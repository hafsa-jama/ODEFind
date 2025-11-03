# ODEFind

**ODEFind** is a visualization platform that helps education analysts and policymakers explore the distribution of educational facilities across Canada.

It uses data from [Statistics Canada's Open Database of Educational Facilities (ODEF)](https://www150.statcan.gc.ca/n1/en/catalogue/37260001) to visualize facility types (Primary, Secondary, College) by province or region.

**Tech Stack:** React (TypeScript), Spring Boot, MariaDB, Docker, GitLab CI/CD


**Setup**
After cloning the repository, run `docker compose up --build`. This will create the docker containers required for development, install dependencies and run the site locally at `localhost:3000`.
The default compose file uses the front end's development docker file. The difference between the two is that in with the development file, the front end has access to hot reloads.
Make changes to the site, and they will appear live. Backend changes still require another `docker compose up --build`.

**Deploying**
First, merge any changes (which should be in main by this point) into the `deploy` branch.
Then, SSH into `socs@coral.socs.uoguelph.ca`. If you do not have the password, ask another developer for it.
Navigate to the `odefind` directory. Then, after making sure you are in the `deploy` branch, run `sudo bash ./deploy.sh`.
The command will fail if you are not in the correct branch.
You will be prompted on whether or not docker compose down -v should be run. Answer `y` if you've made database changes that require a wipe.
Note: This will not migrate old data. It will remove all previous rows and rebuild the database from scratch.