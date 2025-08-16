import express from 'express';
import cors from 'cors';

const endpoint = express();
endpoint.use(cors());
endpoint.use(express.json());

endpoint.post('/mgmt/uid_create', (req, res) => {
  const receivedData = req.body;
  console.log('Received data:', receivedData);
  res.status(200).json({ message: 'Data received successfully!', data: receivedData });
});
endpoint.post('/mgmt/atk_create', (req, res) => {
  const receivedData = req.body;
  console.log('Received data:', receivedData);
  res.status(200).json({ message: 'Data received successfully!', data: receivedData });
});
endpoint.post('/mgmt/owner_atk_create', (req, res) => {
  const receivedData = req.body;
  console.log('Received data:', receivedData);
  res.status(200).json({ message: 'Data received successfully!', data: receivedData });
});

endpoint.listen(6001, '0.0.0.0', () => {
  console.log('✅ Backend running at https://150.65.179.132:6001');
});
