from app import SessionLocal, InfrastructureModel, InfrastructureType, ImpactLevel
import time

def seed():
    print("🌱 Seeding database...")
    time.sleep(5)  # Wait for DB
    
    db = SessionLocal()
    
    infrastructure_data = [
        {
            'id': 'INF_001', 'name': 'Tehri Dam', 'infra_type': InfrastructureType.DAM,
            'river_name': 'Bhagirathi', 'construction_year': 2006,
            'impact_level': ImpactLevel.CRITICAL, 'impact_score': 92,
            'latitude': 30.3753, 'longitude': 78.4804,
            'metadata': {'height_m': 260.5, 'capacity_mw': 1000}
        },
        {
            'id': 'INF_002', 'name': 'Farakka Barrage', 'infra_type': InfrastructureType.BARRAGE,
            'river_name': 'Ganga', 'construction_year': 1975,
            'impact_level': ImpactLevel.HIGH, 'impact_score': 81,
            'latitude': 24.8000, 'longitude': 87.9300,
            'metadata': {'gates': 109, 'length_m': 2245}
        },
        {
            'id': 'INF_003', 'name': 'Ram Jhula Bridge', 'infra_type': InfrastructureType.BRIDGE,
            'river_name': 'Ganga', 'construction_year': 1986,
            'impact_level': ImpactLevel.LOW, 'impact_score': 28,
            'latitude': 30.1266, 'longitude': 78.2943,
            'metadata': {'length_m': 450, 'type': 'suspension'}
        },
        {
            'id': 'INF_004', 'name': 'Sardar Sarovar Dam', 'infra_type': InfrastructureType.DAM,
            'river_name': 'Narmada', 'construction_year': 2017,
            'impact_level': ImpactLevel.CRITICAL, 'impact_score': 88,
            'latitude': 21.8333, 'longitude': 73.7500,
            'metadata': {'height_m': 163, 'capacity_mw': 1450}
        },
        {
            'id': 'INF_005', 'name': 'Kosi Barrage', 'infra_type': InfrastructureType.BARRAGE,
            'river_name': 'Kosi', 'construction_year': 1963,
            'impact_level': ImpactLevel.HIGH, 'impact_score': 78,
            'latitude': 25.7400, 'longitude': 87.2600,
            'metadata': {'gates': 56}
        }
    ]
    
    for data in infrastructure_data:
        lat = data.pop('latitude')
        lon = data.pop('longitude')
        metadata = data.get('metadata', {})
        metadata['latitude'] = lat
        metadata['longitude'] = lon
        data['metadata'] = metadata
        
        point = f"SRID=4326;POINT({lon} {lat})"
        data['geometry'] = point
        
        infra = InfrastructureModel(**data)
        db.merge(infra)
    
    db.commit()
    db.close()
    print(f"✅ Seeded {len(infrastructure_data)} infrastructure projects!")

if __name__ == '__main__':
    seed()
