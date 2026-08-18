#!/bin/bash
set -e

echo "Setting up Data environment..."
cd "/Users/thrilokm/BENGALURU RESILIENCE AI/data"
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
deactivate

echo "Setting up ML environment..."
cd "/Users/thrilokm/BENGALURU RESILIENCE AI/ml"
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
deactivate

echo "Setting up Backend environment..."
cd "/Users/thrilokm/BENGALURU RESILIENCE AI/backend"
python3 -m venv venv
source venv/bin/activate
pip install "fastapi[all]" sqlalchemy psycopg2-binary redis celery pytest httpx pydantic
pip freeze > requirements.txt
deactivate

echo "Setting up Frontend environment..."
cd "/Users/thrilokm/BENGALURU RESILIENCE AI/frontend"
npx -y create-next-app@latest . --ts --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm --yes

echo "All dependencies installed successfully!"
