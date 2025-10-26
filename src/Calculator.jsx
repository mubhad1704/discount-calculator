import React, { useState } from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import './calculator.css';

function Calculator() {
  const [amount, setAmount] = useState('');
  const [discount, setDiscount] = useState('');
  const [newPrice, setNewPrice] = useState(0);
  const [saved, setSaved] = useState(0);

  const handleCalculate = () => {
    if (amount && discount) {
      if(discount>100){
        alert('Discount cannot be greater than 100%')
      }
      const savedAmount = (amount * discount) / 100;
      const finalPrice = amount - savedAmount;
      setNewPrice(finalPrice.toFixed(2));
      setSaved(savedAmount.toFixed(2));
    } else {
      alert('Please enter both amount and discount.');
    }
  };

  const handleReset = () => {
    setAmount('');
    setDiscount('');
    setNewPrice(0);
    setSaved(0);
  };

  return (
    <div className="container my-5">
      <div className="row justify-content-center">
        <div className="col-lg-10 col-md-12">
          <Paper elevation={5} className="p-4 rounded-4">
            <div className="row">
              {/* Left side - Results */}
              <div className="col-md-6 col-sm-12 d-flex align-items-center justify-content-center ">
                <div className="text-center w-100">
                  <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold' }}>
                    Price Details
                  </Typography>
                  <Divider className="mb-3" />
                  <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                    Actual Price
                  </Typography>
                  <Typography variant="h4" color="primary" gutterBottom>
                    ₹{amount || 0}
                  </Typography>
                  <div className="d-flex justify-content-around mt-4">
                    <div>
                      <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                        New Price
                      </Typography>
                      <Typography variant="h5" color="success.main">
                        ₹{newPrice}
                      </Typography>
                    </div>
                    <div>
                      <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                        You Save
                      </Typography>
                      <Typography variant="h5" color="error.main">
                        ₹{saved}
                      </Typography>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right side - Inputs */}
              <div className="col-md-6 col-sm-12 d-flex align-items-center justify-content-center flex-column">
                <Box
                  component="form"
                  sx={{
                    '& > :not(style)': { m: 1, width: '30ch' },
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                  }}
                  noValidate
                  autoComplete="off"
                >
                  <TextField
                    label="Amount (₹)"
                    variant="standard"
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    inputProps={{ min: 0 }}
                  />
                  <TextField
                    label="Discount (%)"
                    variant="standard"
                    type="number"
                    value={discount}
                    onChange={(e) => setDiscount(e.target.value)}
                    inputProps={{ min: 0 }}
                  />
                </Box>

                <Stack spacing={2} direction="row" className="mt-3">
                  <Button variant="contained" sx={{backgroundColor:"#b67366ff", color:"white"}} onClick={handleCalculate}>
                    Calculate
                  </Button>
                  <Button variant="outlined"  sx={{ color:"#bb7162ff",borderColor:"#bb7162ff"}} onClick={handleReset}>
                    Reset
                  </Button>
                </Stack>
              </div>
            </div>
          </Paper>
        </div>
      </div>
    </div>
  );
}

export default Calculator;
