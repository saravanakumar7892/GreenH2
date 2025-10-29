const mongoose = require('mongoose');
const Unit = require('./FuelCell/Schema/unit'); 
const RulPrediction = require('./FuelCell/Schema/rulPrediction');
async function main() {
  try {
    await mongoose.connect('mongodb://localhost:27017/GreenHydrogen');
    console.log('Connected to MongoDB');
    // 1. Create a Unit
    const unit = new Unit({
      unit_id: 105,
      operating_condition: 'low_pressure'
    });
    const savedUnit = await unit.save();
    console.log('Unit saved:', savedUnit);

    // 2. Create a RUL Prediction referencing the Unit's _id
    const prediction = new RulPrediction({
      id: 5,
      unit_id: savedUnit._id, // This is ObjectId, it is foreign key 
      cycle: 50,
      true_rul: 30,
      predicted_rul: 28,
      error: 2
    });

    const savedPrediction = await prediction.save();
    console.log('Prediction saved:', savedPrediction);

    // 3. Fetch and populate
    const populatedPrediction = await RulPrediction
      .findById(savedPrediction._id)
      .populate('unit_id');

    console.log('Populated RUL Prediction with Unit:', populatedPrediction);

    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  } catch (err) {
    console.error('Error:', err);
  }
}
main();