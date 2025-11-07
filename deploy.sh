# A script made to enable anyone to quickly deploy the page.
# This script is intended to run on the socs server.
# To run from the /odefind directory: sudo bash ./deploy.sh

echo "Running deploy script"

# Get the current git branch name
BRANCH=$(git rev-parse --abbrev-ref HEAD)

if [ "$BRANCH" != "deploy" ]; then
  echo "Wrong branch detected:" $BRANCH " | Please merge your changes to the deploy branch."
#  exit 1;
fi

read -p "Run compose down? (Are there changes to the database) y\Y: " DODOWN

if [ $DODOWN == 'y' ] || [ $DODOWN == 'Y' ]; then
  echo "Composing down..."
  sudo docker compose down -v
fi

echo "Composing up..."

sudo docker compose -f compose.deploy.yaml up --build -d

if [ $DODOWN == 'y' ] || [ $DODOWN == 'Y' ]; then
  echo "Re-populating database"
  pip3 install --no-cache-dir -r ingestor/requirements.txt
  python3 ingestor/ingestor.py
fi

echo "Deployment complete. Please verify at coral.socs.uoguelph.ca"