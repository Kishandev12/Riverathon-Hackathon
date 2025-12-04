CREATE EXTENSION IF NOT EXISTS postgis;
CREATE EXTENSION IF NOT EXISTS postgis_topology;

DO $$ BEGIN
    CREATE TYPE impact_level AS ENUM ('low', 'medium', 'high', 'critical');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE infrastructure_type AS ENUM (
        'dam', 'bridge', 'barrage', 'embankment', 
        'water_treatment', 'industrial', 'hydropower'
    );
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

GRANT ALL PRIVILEGES ON DATABASE riverathon_db TO riverathon;
GRANT ALL ON SCHEMA public TO riverathon;
