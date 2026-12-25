# ============================================================
# DevOps Lecture 08 - CI/CD Assignment
# Student Name : Sufian Khan
# Roll Number  : SE-241086
# This image is built and pushed automatically by GitHub Actions
# ============================================================

FROM node:18-alpine

LABEL maintainer="Sufian Khan" \
      student.name="Sufian Khan" \
      student.roll_number="SE-241086"

WORKDIR /app

COPY package.json ./
RUN npm install --omit=dev

COPY app.js ./

EXPOSE 3000

CMD ["node", "app.js"]
