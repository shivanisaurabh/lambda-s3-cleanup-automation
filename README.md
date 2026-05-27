# shivanis3Cleanupdemo

AWS Lambda S3 Bucket Cleanup Automation Using Boto3
Objective

The objective of this assignment is to automate the deletion of old files from an Amazon S3 bucket using AWS Lambda and Boto3.

The Lambda function automatically identifies and deletes files older than 30 days from the specified S3 bucket.

Services Used
Amazon S3
AWS Lambda
IAM (Identity and Access Management)
Python 3.x
Boto3 SDK
Project Overview

This project demonstrates serverless automation using AWS services.

The Lambda function performs the following operations:

Connects to the S3 bucket using Boto3
Lists all objects inside the bucket
Checks the last modified date of each file
Identifies files older than 30 days
Deletes old files automatically
Prints deleted file names into logs for monitoring
Architecture
S3 Bucket
    ↓
AWS Lambda Function
    ↓
Check File Age
    ↓
Delete Old Files
Step 1: S3 Bucket Creation

An Amazon S3 bucket was created for storing sample files.

Example bucket name:

shivani-s3-cleanup-demo

Multiple files were uploaded into the bucket for testing purposes.

Some files were treated as old files to test the cleanup automation.

Step 2: IAM Role Creation

An IAM role was created for the Lambda function.

The following AWS managed policy was attached:

AmazonS3FullAccess

This policy allows Lambda to:

Access S3 buckets
List bucket objects
Read object metadata
Delete files from the bucket
Step 3: AWS Lambda Function Creation

A Lambda function was created using the following configuration:

Configuration	Value
Runtime	Python 3.x
Function Type	Author from Scratch
Execution Role	LambdaS3CleanupRole

The IAM role created earlier was assigned to the Lambda function.

Step 4: Python Boto3 Script Implementation

The Lambda function was implemented using Python and Boto3 SDK.

The script performs:

S3 client initialization
Bucket object listing
Date comparison logic
Automated file deletion
Python Code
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
Step 5: Lambda Function Testing

The Lambda function was manually triggered using the AWS Lambda Test feature.

Test Result:

{
  "statusCode": 200,
  "body": "Old files cleanup completed"
}

After execution:

Files older than 30 days were deleted successfully
Recent files remained available in the bucket