import firebase_admin
from firebase_admin import credentials, db
import os

# Load the Firebase service account key
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
KEY_PATH = os.path.join(BASE_DIR, "firebasekey.json")

cred = credentials.Certificate(KEY_PATH)
firebase_admin.initialize_app(cred, {
    'databaseURL': 'https://joblisting-4f4b7-default-rtdb.firebaseio.com/'
})

ref = db.reference("jobs")
