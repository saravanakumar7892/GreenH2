import pandas as pd
import numpy as np
import pickle
import warnings
warnings.filterwarnings('ignore')

# Data preprocessing and visualization
import seaborn as sns
import matplotlib.pyplot as plt
from sklearn.preprocessing import StandardScaler, LabelEncoder
from sklearn.model_selection import train_test_split, cross_val_score, GridSearchCV
from sklearn.metrics import mean_squared_error, r2_score, mean_absolute_error

# Machine Learning Models
from sklearn.linear_model import LinearRegression, Ridge, Lasso, ElasticNet
from sklearn.ensemble import RandomForestRegressor, GradientBoostingRegressor, AdaBoostRegressor
from sklearn.svm import SVR
from sklearn.tree import DecisionTreeRegressor
from sklearn.neighbors import KNeighborsRegressor
from xgboost import XGBRegressor
from lightgbm import LGBMRegressor
from catboost import CatBoostRegressor

class FeasibilityMLModel:
    def __init__(self, csv_file_path):
        """
        Initialize the ML model with CSV file path
        """
        self.csv_file_path = csv_file_path
        self.df = None
        self.X = None
        self.y = None
        self.X_train = None
        self.X_test = None
        self.y_train = None
        self.y_test = None
        self.scaler = StandardScaler()
        self.best_model = None
        self.best_model_name = None
        self.best_score = -np.inf
        self.model_results = {}
        
    def load_and_preprocess_data(self):
        """
        Load CSV data and preprocess it
        """
        print("Loading and preprocessing data...")
        
        # Load data
        self.df = pd.read_csv(self.csv_file_path)
        
        # Display basic info about the dataset
        print(f"Dataset shape: {self.df.shape}")
        print(f"Columns: {list(self.df.columns)}")
        print(f"Missing values:\n{self.df.isnull().sum()}")
        
        # Handle missing values if any
        if self.df.isnull().sum().sum() > 0:
            print("Handling missing values...")
            # Fill numerical columns with median
            numerical_cols = self.df.select_dtypes(include=[np.number]).columns
            for col in numerical_cols:
                if self.df[col].isnull().sum() > 0:
                    self.df[col].fillna(self.df[col].median(), inplace=True)
            
            # Fill categorical columns with mode
            categorical_cols = self.df.select_dtypes(include=['object']).columns
            for col in categorical_cols:
                if self.df[col].isnull().sum() > 0:
                    self.df[col].fillna(self.df[col].mode()[0], inplace=True)
        
        # Encode categorical variables if any
        categorical_cols = self.df.select_dtypes(include=['object']).columns
        if len(categorical_cols) > 0:
            print(f"Encoding categorical columns: {list(categorical_cols)}")
            le = LabelEncoder()
            for col in categorical_cols:
                if col != 'Feasibility_Score':  # Don't encode target variable
                    self.df[col] = le.fit_transform(self.df[col])
        
        # Prepare features and target
        # Remove non-feature columns
        feature_columns = [col for col in self.df.columns if col not in ['Feasibility_Score', 'city_name']]
        
        self.X = self.df[feature_columns]
        self.y = self.df['Feasibility_Score']
        
        print(f"Features: {list(self.X.columns)}")
        print(f"Target variable: Feasibility_Score")
        
        # Split the data
        self.X_train, self.X_test, self.y_train, self.y_test = train_test_split(
            self.X, self.y, test_size=0.2, random_state=42
        )
        
        # Scale the features
        self.X_train_scaled = self.scaler.fit_transform(self.X_train)
        self.X_test_scaled = self.scaler.transform(self.X_test)
        
        print(f"Training set size: {self.X_train.shape[0]}")
        print(f"Test set size: {self.X_test.shape[0]}")
        
    def create_models(self):
        """
        Create dictionary of models to compare
        """
        models = {
            'Linear Regression': LinearRegression(),
            'Ridge Regression': Ridge(alpha=1.0),
            'Lasso Regression': Lasso(alpha=0.1),
            'ElasticNet': ElasticNet(alpha=0.1, l1_ratio=0.5),
            'Decision Tree': DecisionTreeRegressor(random_state=42),
            'Random Forest': RandomForestRegressor(n_estimators=100, random_state=42),
            'Gradient Boosting': GradientBoostingRegressor(n_estimators=100, random_state=42),
            'AdaBoost': AdaBoostRegressor(n_estimators=100, random_state=42),
            'SVR': SVR(kernel='rbf', C=1.0, gamma='scale'),
            'KNN': KNeighborsRegressor(n_neighbors=5),
            'XGBoost': XGBRegressor(n_estimators=100, random_state=42, verbosity=0),
            'LightGBM': LGBMRegressor(n_estimators=100, random_state=42, verbosity=-1),
            'CatBoost': CatBoostRegressor(n_estimators=100, random_state=42, verbose=False)
        }
        return models
    
    def train_and_evaluate_models(self):
        """
        Train all models and evaluate their performance
        """
        print("\nTraining and evaluating models...")
        models = self.create_models()
        
        results = []
        
        for name, model in models.items():
            print(f"Training {name}...")
            
            try:
                # Use scaled data for models that benefit from scaling
                if name in ['Linear Regression', 'Ridge Regression', 'Lasso Regression', 
                           'ElasticNet', 'SVR', 'KNN']:
                    X_train_use = self.X_train_scaled
                    X_test_use = self.X_test_scaled
                else:
                    X_train_use = self.X_train
                    X_test_use = self.X_test
                
                # Train model
                model.fit(X_train_use, self.y_train)
                
                # Make predictions
                y_pred = model.predict(X_test_use)
                
                # Calculate metrics
                mse = mean_squared_error(self.y_test, y_pred)
                rmse = np.sqrt(mse)
                mae = mean_absolute_error(self.y_test, y_pred)
                r2 = r2_score(self.y_test, y_pred)
                
                # Cross-validation score
                cv_scores = cross_val_score(model, X_train_use, self.y_train, 
                                          cv=5, scoring='r2')
                cv_mean = cv_scores.mean()
                cv_std = cv_scores.std()
                
                # Store results
                result = {
                    'Model': name,
                    'RMSE': rmse,
                    'MAE': mae,
                    'R²': r2,
                    'CV_R²_Mean': cv_mean,
                    'CV_R²_Std': cv_std
                }
                
                results.append(result)
                self.model_results[name] = {
                    'model': model,
                    'metrics': result,
                    'use_scaled': name in ['Linear Regression', 'Ridge Regression', 'Lasso Regression', 
                                         'ElasticNet', 'SVR', 'KNN']
                }
                
                # Check if this is the best model so far
                if cv_mean > self.best_score:
                    self.best_score = cv_mean
                    self.best_model = model
                    self.best_model_name = name
                    
            except Exception as e:
                print(f"Error training {name}: {str(e)}")
                continue
        
        # Create results DataFrame
        results_df = pd.DataFrame(results)
        results_df = results_df.sort_values('CV_R²_Mean', ascending=False)
        
        print("\nModel Performance Comparison:")
        print("="*80)
        print(results_df.to_string(index=False, float_format='%.4f'))
        
        return results_df
    
    def hyperparameter_tuning(self):
        """
        Perform hyperparameter tuning for top 3 models
        """
        print(f"\nPerforming hyperparameter tuning for top models...")
        
        # Get top 3 models
        top_models = list(self.model_results.keys())[:3]
        
        # Define parameter grids
        param_grids = {
            'Random Forest': {
                'n_estimators': [50, 100, 200],
                'max_depth': [10, 20, None],
                'min_samples_split': [2, 5, 10]
            },
            'XGBoost': {
                'n_estimators': [50, 100, 200],
                'max_depth': [3, 6, 10],
                'learning_rate': [0.01, 0.1, 0.2]
            },
            'LightGBM': {
                'n_estimators': [50, 100, 200],
                'max_depth': [3, 6, 10],
                'learning_rate': [0.01, 0.1, 0.2]
            },
            'Gradient Boosting': {
                'n_estimators': [50, 100, 200],
                'max_depth': [3, 6, 10],
                'learning_rate': [0.01, 0.1, 0.2]
            }
        }
        
        best_tuned_model = None
        best_tuned_score = -np.inf
        best_tuned_name = None
        
        for model_name in top_models:
            if model_name in param_grids:
                print(f"Tuning {model_name}...")
                
                model_info = self.model_results[model_name]
                base_model = model_info['model']
                use_scaled = model_info['use_scaled']
                
                X_train_use = self.X_train_scaled if use_scaled else self.X_train
                
                # Create new instance of the model
                if model_name == 'Random Forest':
                    model = RandomForestRegressor(random_state=42)
                elif model_name == 'XGBoost':
                    model = XGBRegressor(random_state=42, verbosity=0)
                elif model_name == 'LightGBM':
                    model = LGBMRegressor(random_state=42, verbosity=-1)
                elif model_name == 'Gradient Boosting':
                    model = GradientBoostingRegressor(random_state=42)
                
                # Perform grid search
                grid_search = GridSearchCV(
                    model, 
                    param_grids[model_name],
                    cv=5,
                    scoring='r2',
                    n_jobs=-1,
                    verbose=0
                )
                
                grid_search.fit(X_train_use, self.y_train)
                
                if grid_search.best_score_ > best_tuned_score:
                    best_tuned_score = grid_search.best_score_
                    best_tuned_model = grid_search.best_estimator_
                    best_tuned_name = model_name
                
                print(f"Best {model_name} CV Score: {grid_search.best_score_:.4f}")
                print(f"Best {model_name} Parameters: {grid_search.best_params_}")
        
        # Update best model if tuned model is better
        if best_tuned_score > self.best_score:
            self.best_model = best_tuned_model
            self.best_model_name = best_tuned_name + " (Tuned)"
            self.best_score = best_tuned_score
            print(f"\nBest model updated to: {self.best_model_name}")
        
    def save_best_model(self, filename='best_feasibility_model.pkl'):
        """
        Save the best model and scaler to pickle file
        """
        print(f"\nSaving best model: {self.best_model_name}")
        
        # Prepare model package
        model_package = {
            'model': self.best_model,
            'scaler': self.scaler,
            'model_name': self.best_model_name,
            'best_score': self.best_score,
            'feature_columns': list(self.X.columns),
            'use_scaled': self.best_model_name in ['Linear Regression', 'Ridge Regression', 
                                                 'Lasso Regression', 'ElasticNet', 'SVR', 'KNN']
        }
        
        with open(filename, 'wb') as f:
            pickle.dump(model_package, f)
        
        print(f"Model saved as: {filename}")
        
    def visualize_results(self):
        """
        Create visualizations for model comparison
        """
        print("\nCreating visualizations...")
        
        # Extract metrics for plotting
        model_names = []
        r2_scores = []
        rmse_scores = []
        
        for name, info in self.model_results.items():
            model_names.append(name)
            r2_scores.append(info['metrics']['R²'])
            rmse_scores.append(info['metrics']['RMSE'])
        
        # Create subplots
        fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(15, 6))
        
        # R² Score comparison
        ax1.barh(model_names, r2_scores)
        ax1.set_xlabel('R² Score')
        ax1.set_title('Model Comparison - R² Score')
        ax1.grid(axis='x', alpha=0.3)
        
        # RMSE comparison
        ax2.barh(model_names, rmse_scores)
        ax2.set_xlabel('RMSE')
        ax2.set_title('Model Comparison - RMSE')
        ax2.grid(axis='x', alpha=0.3)
        
        plt.tight_layout()
        plt.savefig('model_comparison.png', dpi=300, bbox_inches='tight')
        plt.show()
        
        # Feature importance for tree-based models
        if hasattr(self.best_model, 'feature_importances_'):
            plt.figure(figsize=(10, 6))
            feature_importance = pd.DataFrame({
                'feature': self.X.columns,
                'importance': self.best_model.feature_importances_
            }).sort_values('importance', ascending=False)
            
            plt.barh(feature_importance['feature'], feature_importance['importance'])
            plt.xlabel('Feature Importance')
            plt.title(f'Feature Importance - {self.best_model_name}')
            plt.gca().invert_yaxis()
            plt.tight_layout()
            plt.savefig('feature_importance.png', dpi=300, bbox_inches='tight')
            plt.show()
    
    def run_complete_pipeline(self):
        """
        Run the complete ML pipeline
        """
        print("Starting Renewable Energy Feasibility ML Pipeline...")
        print("="*60)
        
        # Load and preprocess data
        self.load_and_preprocess_data()
        
        # Train and evaluate models
        results_df = self.train_and_evaluate_models()
        
        # Hyperparameter tuning
        self.hyperparameter_tuning()
        
        # Save best model
        self.save_best_model()
        
        # Create visualizations
        self.visualize_results()
        
        print("\n" + "="*60)
        print("FINAL RESULTS:")
        print("="*60)
        print(f"Best Model: {self.best_model_name}")
        print(f"Best CV R² Score: {self.best_score:.4f}")
        print(f"Model saved as: best_feasibility_model.pkl")
        
        return self.best_model, results_df

def load_and_predict(model_path, new_data):
    """
    Load saved model and make predictions on new data
    """
    with open(model_path, 'rb') as f:
        model_package = pickle.load(f)
    
    model = model_package['model']
    scaler = model_package['scaler']
    use_scaled = model_package['use_scaled']
    
    if use_scaled:
        new_data_scaled = scaler.transform(new_data)
        predictions = model.predict(new_data_scaled)
    else:
        predictions = model.predict(new_data)
    
    return predictions

# Example usage
if __name__ == "__main__":
    # Initialize the ML pipeline
    # Replace 'your_data.csv' with your actual CSV file path
    ml_pipeline = FeasibilityMLModel('./Dataset/cleaned_file_with_city_names.csv')
    
    # Run the complete pipeline
    best_model, results = ml_pipeline.run_complete_pipeline()
    
    # Example of loading and using the saved model
    # new_data = pd.read_csv('new_data.csv')  # New data with same features
    # predictions = load_and_predict('best_feasibility_model.pkl', new_data)
    # print(f"Predictions: {predictions}")
