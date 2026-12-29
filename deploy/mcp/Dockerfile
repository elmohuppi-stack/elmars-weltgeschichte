# MCP-Server (dienst.py) und KI-Suche (frage.py) über den Artikeln. Wird nur neu gebaut, wenn sich dieser Ordner ändert.
FROM python:3.13-alpine
COPY requirements.txt /requirements.txt
RUN pip install --no-cache-dir --no-deps -r /requirements.txt
COPY dienst.py frage.py /
USER nobody
CMD ["python", "-u", "/dienst.py"]
