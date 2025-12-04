from flask import Flask, jsonify, request
from flask_cors import CORS
from sqlalchemy import create_engine, Column, Integer, String, Float, DateTime, JSON, Enum as SQLEnum
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from geoalchemy2 import Geometry
from datetime import datetime
import os
from enum import Enum

app = Flask(__name__)
CORS(app)

DATABASE_URL = os.getenv('DATABASE_URL', 'postgresql://riverathon:secure_password_123@database:5432/riverathon_db')

engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

class ImpactLevel(str, Enum):
    LOW = "low"
    MEDIUM = "medium"
    HIGH = "high"
    CRITICAL = "critical"

class InfrastructureType(str, Enum):
    DAM = "dam"
    BRIDGE = "bridge"
    BARRAGE = "barrage"
    EMBANKMENT = "embankment"
    WATER_TREATMENT = "water_treatment"
    INDUSTRIAL = "industrial"
    HYDROPOWER = "hydropower"

class InfrastructureModel(Base):
    __tablename__ = "infrastructure"
    
    id = Column(String, primary_key=True)
    name = Column(String, nullable=False)
    infra_type = Column(SQLEnum(InfrastructureType), nullable=False)
    river_name = Column(String, nullable=False)
    construction_year = Column(Integer)
    impact_level = Column(SQLEnum(ImpactLevel), nullable=False)
    impact_score = Column(Float)
    geometry = Column(Geometry('POINT', srid=4326))
    metadata = Column(JSON)
    created_at = Column(DateTime, default=datetime.utcnow)

Base.metadata.create_all(bind=engine)

@app.route('/api/health', methods=['GET'])
def health():
    return jsonify({'status': 'healthy', 'timestamp': datetime.utcnow().isoformat()})

@app.route('/api/infrastructure', methods=['GET'])
def get_infrastructure():
    db = SessionLocal()
    results = db.query(InfrastructureModel).all()
    data = [{
        'id': r.id,
        'name': r.name,
        'infra_type': r.infra_type.value,
        'river_name': r.river_name,
        'construction_year': r.construction_year,
        'impact_level': r.impact_level.value,
        'impact_score': r.impact_score,
        'latitude': r.metadata.get('latitude') if r.metadata else None,
        'longitude': r.metadata.get('longitude') if r.metadata else None,
        'metadata': r.metadata
    } for r in results]
    db.close()
    return jsonify({'total': len(data), 'data': data})

@app.route('/api/statistics', methods=['GET'])
def get_statistics():
    db = SessionLocal()
    total = db.query(InfrastructureModel).count()
    
    by_type = {}
    for t in InfrastructureType:
        count = db.query(InfrastructureModel).filter(InfrastructureModel.infra_type == t).count()
        by_type[t.value] = count
    
    by_impact = {}
    for level in ImpactLevel:
        count = db.query(InfrastructureModel).filter(InfrastructureModel.impact_level == level).count()
        by_impact[level.value] = count
    
    db.close()
    return jsonify({
        'total_infrastructure': total,
        'total_rivers': 9,
        'by_type': by_type,
        'by_impact_level': by_impact
    })

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
