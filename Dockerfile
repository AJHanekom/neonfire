# --- STAGE 1: Build Stage ---
# Use a node image for building the Angular application
FROM node:22-slim 

# Set the working directory
WORKDIR /app

# Copy package.json and package-lock.json
# Using separate copy commands leverages Docker's build cache
COPY package.json package-lock.json ./

# Install dependencies (only production dependencies are strictly needed for the build, 
# but installing all and running the build script is standard)
RUN npm install

# Copy the rest of the application source code
COPY . .

# Build the Angular application
# Use the production configuration for optimal bundle size and performance.
# Assumes the build output is configured to 'dist/neonpixel/browser' by default (Angular CLI v17+)
CMD ["npm","run","start:prod"]