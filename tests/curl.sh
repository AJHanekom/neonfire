
# CREATE USER
# curl -X POST -H "Content-Type: application/json" -d '{"username": "jane", "email": "jane.doe@example.com", "first_name": "Jane", "last_name": "Doe"}' http://localhost:3001/users | jq .

# GET USERS
curl -X GET http://localhost:3200/users -H "Origin: https://www.example.com" | jq .


# UPDATE USER BY EMAIL
# curl -X PUT -H "Content-Type: application/json" -d '{"email": "jane.doe@example.com", "first_name": "Janet", "last_name": "Jackson"}' http://localhost:3001/users/email/jane.doe@example.com | jq .

# UPDATE USER BY ID
# curl -X PUT -H "Content-Type: application/json" -d '{"first_name": "John"}' http://localhost:3001/users/1 | jq .

# DELETE USER
# curl -X DELETE http://localhost:3001/users | jq .

# DELETE USER by ID
# curl -X DELETE http://localhost:3001/users/1 | jq .

# DELETE USER by Email
# curl -X DELETE http://localhost:3001/users/email/jane.doe@example.com | jq .


