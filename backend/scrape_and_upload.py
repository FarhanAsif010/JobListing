import os
import json
import time
import firebase_admin
from firebase_admin import credentials, db
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

# Setup Chrome options
chrome_options = Options()
chrome_options.add_argument("--headless")
chrome_options.add_argument("--no-sandbox")
chrome_options.add_argument("--disable-dev-shm-usage")

# Start Chrome WebDriver
driver = webdriver.Chrome(options=chrome_options)

# Firebase setup
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
KEY_PATH = os.path.join(BASE_DIR, "firebasekey.json")  # Make sure this file exists
cred = credentials.Certificate(KEY_PATH)

firebase_admin.initialize_app(cred, {
    'databaseURL': 'https://joblisting-4f4b7-default-rtdb.firebaseio.com/'  # replace with your own database URL
})

try:
    # Open the website
    url = "https://www.actuarylist.com/"
    driver.get(url)

    wait = WebDriverWait(driver, 15)
    job_section = wait.until(
        EC.presence_of_element_located((By.CSS_SELECTOR, "section.section.Job_grid-section__kgIsR"))
    )

    driver.execute_script("window.scrollTo(0, document.body.scrollHeight);")
    time.sleep(2)

    job_articles = job_section.find_elements(By.TAG_NAME, "article")
    print(f"Found {len(job_articles)} articles. Extracting job details...\n")

    scraped_jobs = []

    for article in job_articles:
        if article.text.strip():
            try:
                job = {}
                job['company'] = article.find_element(By.CLASS_NAME, "Job_job-card__company__7T9qY").text
                job['position'] = article.find_element(By.CLASS_NAME, "Job_job-card__position__ic1rc").text
                job['link'] = article.find_element(By.CSS_SELECTOR, "a.Job_job-page-link__a5I5g").get_attribute("href")
                job['location'] = article.find_element(By.CLASS_NAME, "Job_job-card__locations__x1exr").text
                job['posted'] = article.find_element(By.CLASS_NAME, "Job_job-card__posted-on__NCZaJ").text

                print(f"🏢 {job['company']} | 💼 {job['position']} | 📍 {job['location']} | 📅 {job['posted']}")
                print(f"🔗 {job['link']}\n")

                scraped_jobs.append(job)

            except Exception as e:
                print("⚠️ Skipping invalid article:", e)

    # Save to JSON file
    output_path = os.path.join(BASE_DIR, "scraped_jobs.json")
    with open(output_path, "w", encoding="utf-8") as f:
        json.dump(scraped_jobs, f, ensure_ascii=False, indent=4)
    print(f"✅ Saved scraped data to {output_path}")

    # Upload to Firebase
    ref = db.reference("scrapedJobs")
    ref.set(scraped_jobs)  # Overwrites existing data — use .push() to append if needed
    print("✅ Uploaded scraped data to Firebase")

except Exception as e:
    print("❌ Error during scraping or uploading:", e)

finally:
    driver.quit()
