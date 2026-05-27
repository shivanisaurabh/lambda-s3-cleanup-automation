import boto3
from datetime import datetime, timezone, timedelta

s3 = boto3.client('s3')

BUCKET_NAME = 'your-bucket-name'

def lambda_handler(event, context):

    # Get current date
    current_date = datetime.now(timezone.utc)

    # Files older than 30 days
    days_old = 30

    # List objects in bucket
    response = s3.list_objects_v2(Bucket=BUCKET_NAME)

    # Check if bucket has files
    if 'Contents' not in response:
        print("Bucket is empty")
        return

    # Loop through files
    for obj in response['Contents']:

        file_name = obj['Key']
        last_modified = obj['LastModified']

        # Calculate age
        file_age = current_date - last_modified

        # Delete old files
        if file_age > timedelta(days=days_old):

            s3.delete_object(
                Bucket=BUCKET_NAME,
                Key=file_name
            )

            print(f"Deleted file: {file_name}")

    return {
        'statusCode': 200,
        'body': 'Old files cleanup completed'
    }