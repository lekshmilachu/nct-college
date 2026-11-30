
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status

from .mongodb import enquiries_collection


@api_view(['GET', 'POST'])
def enquiry_list(request):

    if request.method == 'GET':
        return Response({
            "message": "NCT Enquiry API is working!"
        })

    if request.method == 'POST':

        name = request.data.get('name')
        email = request.data.get('email')
        phone = request.data.get('phone')
        program = request.data.get('program')
        message = request.data.get('message')

        if not name or not email:
            return Response(
                {"error": "Name and email are required."},
                status=status.HTTP_400_BAD_REQUEST
            )

        enquiry = {
            "name": name,
            "email": email,
            "phone": phone,
            "program": program,
            "message": message
        }

        result = enquiries_collection.insert_one(enquiry)

        return Response({
            "message": "Enquiry saved successfully!",
            "id": str(result.inserted_id)
        }, status=status.HTTP_201_CREATED)
