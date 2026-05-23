# League Table

A modern sports league management system with automatic points calculation based on match results. Built with Spring Boot backend and React frontend.

## Features

- **League Management**: Create and manage multiple sports leagues
- **Team Management**: Add teams to leagues with automatic stat tracking
- **Fixture Management**: Generate round-robin fixtures (home and away matches)
- **Automatic Points Calculation**: Points automatically update based on match results:
  - Win: 3 points
  - Draw: 1 point
  - Loss: 0 points
- **Standings Table**: Real-time league standings with automatic sorting
- **Admin Dashboard**: Secure admin interface for managing leagues, teams, and fixtures
- **Persistent Storage**: File-based H2 database for data persistence

## Tech Stack

### Backend
- Java 24
- Spring Boot 3.5.0
- Spring Data JPA
- H2 Database (file-based for persistence)
- Spring Security (basic authentication)

### Frontend
- React 18 (via CDN)
- TailwindCSS (via CDN)
- Babel (for JSX transformation)

## Prerequisites

- Java 24 or higher
- Maven (included via Maven wrapper)
- Modern web browser

## Installation

1. Clone the repository:
```bash
git clone https://github.com/deepakdeepakdeepak/LeagueTable.git
cd LeagueTable
```

2. The project uses the Maven wrapper, so no additional installation is required.

## Running the Application

1. Start the Spring Boot application:
```bash
./mvnw spring-boot:run
```

2. The application will start on port 8081

3. Open your browser and navigate to:
```
http://localhost:8081
```

## Authentication

### Admin Dashboard Access

- **Username**: `user`
- **Password**: `pass`

To access the admin dashboard:
1. Click "Sign In" in the navigation bar
2. Enter the credentials above
3. You will be redirected to the admin dashboard

## Database

The application uses H2 file-based database for persistent storage:
- Database file location: `./data/leaguetable.mv.db`
- H2 Console: `http://localhost:8081/h2-console`
- JDBC URL: `jdbc:h2:file:./data/leaguetable`

Data persists across application restarts.

## API Endpoints

### Public Endpoints
- `GET /api/leagues` - Get all leagues
- `GET /api/tables/{league_name}` - Get standings for a specific league

### Admin Endpoints (requires authentication)
- `GET /api/admin/leagues` - Get all leagues
- `POST /api/admin/create-league` - Create a new league
- `GET /api/admin/teams` - Get all teams
- `POST /api/admin/add-team` - Add a team to a league
- `PUT /api/admin/update-team/{teamId}` - Update team statistics
- `DELETE /api/admin/team/{teamId}` - Delete a team
- `DELETE /api/admin/league/{leagueName}` - Delete a league

### Fixture Endpoints
- `GET /api/fixtures/league/{leagueName}` - Get fixtures for a league
- `POST /api/fixtures/create` - Create a fixture
- `PUT /api/fixtures/update/{fixtureId}` - Update fixture score (auto-calculates points)
- `DELETE /api/fixtures/{fixtureId}` - Delete a fixture
- `POST /api/fixtures/generate/{leagueName}` - Generate round-robin fixtures (home & away)
- `POST /api/fixtures/recalculate/{leagueName}` - Recalculate standings from fixtures

## Usage Guide

### Creating a League
1. Sign in to the admin dashboard
2. Go to "Create League" tab
3. Enter league name
4. Click "Create League"

### Adding Teams
1. Go to "Add Team" tab
2. Select a league
3. Enter team name
4. Click "Add Team"
5. Teams start with 0 points and 0 games played

### Generating Fixtures
1. Go to "Fixtures" tab
2. Select a league
3. Click "Generate All Fixtures"
4. This creates home and away fixtures for all teams (round-robin)

### Updating Match Results
1. Go to "Fixtures" tab
2. Select a league
3. Enter scores for pending fixtures
4. Points automatically calculate:
   - Winner gets 3 points
   - Draw gives 1 point to each team
   - Loser gets 0 points
5. Check "Overview" tab to see updated standings

### Deleting Items
- **Leagues**: Go to "Overview" tab, click "Delete" next to a league
- **Teams**: Go to "Overview" tab, click "Delete" next to a team
- **Fixtures**: Go to "Fixtures" tab, click "Delete" next to a fixture

## Project Structure

```
LeagueTable/
├── src/
│   ├── main/
│   │   ├── java/com/leaguetable/leaguetable/
│   │   │   ├── controllers/     # REST API controllers
│   │   │   ├── models/          # JPA entities
│   │   │   ├── repository/      # Data repositories
│   │   │   ├── configs/         # Security configuration
│   │   │   └── LeagueTableApplication.java
│   │   └── resources/
│   │       ├── static/          # React frontend
│   │       │   ├── index.html
│   │       │   └── app.js
│   │       └── application.properties
├── data/                         # H2 database files
├── pom.xml                       # Maven configuration
└── README.md                     # This file
```

## Development

### Adding New Features
- Backend: Add new controllers in `src/main/java/com/leaguetable/leaguetable/controllers/`
- Frontend: Add new components in `src/main/resources/static/app.js`
- Database: Add new entities in `src/main/java/com/leaguetable/leaguetable/models/`

### Database Schema
- **Leagues**: League information
- **Standings**: Team standings with points, games played, wins, losses, draws
- **Fixtures**: Match fixtures with teams, scores, and status

## License

This project is for educational purposes.
