 Family Info Management

A **House Management System** for villages/towns where each house stores details like:
- House number
- Father & mother names and ages
- Phone number
- List of children with varying names and ages


Built using:
- **Frontend:** HTML, CSS, JavaScript, Bootstrap  
- **Backend:** Python, Django, Django REST Framework  
- **Database:** MySQL


Features :

- **Add** house details including parents and children
- **View** all house information
- **Search** by house number, name, or phone number
- **Filter** based on age or other criteria
- **Sort** results in ascending/descending order
- REST API integration with the frontend
- Fully responsive UI



API Endpoints for houses

| Method | Endpoint          | Description            |
| ------ | ----------------- | ---------------------- |
| GET    | /api/houses/      | List all houses        |
| POST   | /api/houses/      | Add a new house        |
| GET    | /api/houses/<id>/ | Retrieve house details |
| PUT    | /api/houses/<id>/ | Update house           |
| DELETE | /api/houses/<id>/ | Delete house           |



API Endpoints for children


| Method | Endpoint          | Description            |
| ------ | ----------------- | ---------------------- |
| GET    | /api/children/      | List all children        |
| POST   | /api/children/      | Add a newchildren        |
| GET    | /api/children/<id>/ | Retrievechildren details |
| PUT    | /api/children/<id>/ | Updatechildren           |
| DELETE | /api/children/<id>/ | Deletechildren           |
