# Laufzeit der Vertonung auf dem Server; gebaut von scripts/vertonen.mjs, nicht Teil der Website.
FROM python:3.11-slim
RUN apt-get update && apt-get install -y --no-install-recommends git ca-certificates build-essential libopenblas-dev ffmpeg \
  && rm -rf /var/lib/apt/lists/*
RUN git clone https://github.com/gabriele-mastrapasqua/qwen3-tts /opt/qwen \
  && cd /opt/qwen && git checkout -q ef339be58a778b062e1c14382347964552eae007 && make blas
# faster-whisper 1.2.1 läuft nicht mit av ab 16
RUN pip install --no-cache-dir faster-whisper==1.2.1 "av<16" huggingface_hub
# Pocket TTS braucht torch; die CPU-Fassung spart mehrere GB
RUN pip install --no-cache-dir torch==2.16.0 --index-url https://download.pytorch.org/whl/cpu && pip install --no-cache-dir pocket-tts==4.0.1
