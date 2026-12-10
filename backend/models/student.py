import mysql.connector
import os

from dotenv import load_dotenv

load_dotenv()


def get_connection():

    return mysql.connector.connect(
        host=os.getenv("DB_HOST"),
        user=os.getenv("DB_USER"),
        password=os.getenv("DB_PASSWORD"),
        database=os.getenv("DB_NAME")
    )


class Student:

    @staticmethod
    def email_exists(email):

        connection = get_connection()
        cursor = connection.cursor()

        try:

            query = """
            SELECT student_id
            FROM students
            WHERE email = %s
            """

            cursor.execute(query, (email,))

            result = cursor.fetchone()

            return result is not None

        finally:

            cursor.close()
            connection.close()


    @staticmethod
    def register(name, email, password, phone):

        connection = get_connection()
        cursor = connection.cursor()

        try:

            query = """
            INSERT INTO students
            (student_name, email, password, phone)
            VALUES (%s, %s, %s, %s)
            """

            values = (name, email, password, phone)

            cursor.execute(query, values)

            connection.commit()

            return cursor.lastrowid

        except Exception:

            connection.rollback()
            raise

        finally:

            cursor.close()
            connection.close()