FROM node:18

WORKDIR /usr/src/app

COPY package*.json ./
RUN npm install

COPY . .

# If you use TypeScript, install ts-node and typescript
RUN npm install --save-dev ts-node typescript

EXPOSE 3000

CMD ["npm", "start"]