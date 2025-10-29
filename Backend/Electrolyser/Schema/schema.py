from typing import Optional 
from sqlmodel import SQLModel, Field , Relationship
from datetime import datetime
class Electrolyser(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    time_stamp: datetime = Field(default_factory=datetime.utcnow, description="Timestamp of input data")
    u_one: Optional[float] = None
    u_two: Optional[float] = None
    u_three: Optional[float] = None
    u_four: Optional[float] = None
    u_five: Optional[float] = None
    u_total: float = Field(description="Total voltage in Volts")

    temp_hydro_inlet: Optional[float] = Field(default=None, description="Temperature at hydrogen inlet Celsius")
    temp_hydro_outlet: Optional[float] = Field(default=None, description="Temperature at hydrogen outlet Celsius")
    temp_air_inlet: float = Field(description="Temperature at air inlet Celsius")
    temp_air_outlet: float = Field(description="Temperature at air outlet Celsius")
    temp_water_inlet: float = Field(description="Temperature at water inlet Celsius")
    temp_water_outlet: float = Field(description="Temperature at water outlet Celsius")
    
    current: float = Field(description="Current in Amperes")
    current_density: float = Field(description="Current density in Amperes per square centimeter")
    
    pressure_air_inlet: float = Field(description="Pressure at air inlet mbar units")
    pressure_air_outlet: float = Field(description="Pressure at air outlet mbar units")
    pressure_hydrogen_inlet: float = Field(description="Pressure at hydrogen inlet mbar units")
    pressure_hydrogen_outlet: float = Field(description="Pressure at hydrogen outlet mbar units")
    
    flow_rate_hydrogen_inlet: float = Field(description="Flow rate of hydrogen lit/min")
    flow_rate_hydrogen_outlet: float = Field(description="Flow rate of hydrogen lit/min")
    flow_rate_air_inlet: float = Field(description="Flow rate of air lit/min")
    flow_rate_air_outlet: float = Field(description="Flow rate of air lit/min")
    flow_rate_water: float = Field(description="Flow rate of water lit/min")
    
    relative_humidity: Optional[float] = Field(default=None, description="Relative humidity in Percentage")
    issue_output: Optional["ElectrolyserResponse"] =  Relationship(back_populates="electrolyser")


class ElectrolyserResponse(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    electrolyser_id: int = Field(default=None, foreign_key="electrolyser.id" , unique=True)
    electrolyser: Optional["Electrolyser"] = Relationship(back_populates="issue_output")
    time_stamp: datetime = Field(default_factory=datetime.utcnow, description="Timestamp of prediction")
    stack_issue: Optional[bool] = Field(default=None, description="Problem in electrolyser stack")
    hydrogen_path_issue: Optional[bool] = Field(default=None, description="Issue in hydrogen path")
    air_path_issue: Optional[bool] = Field(default=None, description="Issue in air path")
    water_path_issue: Optional[bool] = Field(default=None, description="Issue in water path")
    sensor_issue: Optional[bool] = Field(default=None, description="Sensor malfunction")

