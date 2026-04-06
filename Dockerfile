FROM node:22-slim

# Install python3 and python3-venv for piper-tts
RUN apt-get update && \
    apt-get install -y python3 python3-venv && \
    rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies (including devDependencies for tsx and vite)
RUN npm install

# Copy the rest of the application
COPY . .

# Run setup to download Piper TTS and voices (creates linux binaries in .venv)
RUN npm run setup

# Build the Vite frontend
RUN npm run build

# Expose the server port
EXPOSE 8282

# Start the server
CMD ["npm", "run", "server"]
