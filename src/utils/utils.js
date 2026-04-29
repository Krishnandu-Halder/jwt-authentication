function generateOTP(){
    return Math.floor(100000 + Math.random() * 900000).toString();
}

function getOtpHtml(otp){
    return `
    <DOCTYPE html>
    <html>
    <head>
        <title>OTP Verification</title>
        <style>
            .container {
                max-width: 400px;
                margin: 0 auto;
                padding: 20px;
                border: 1px solid #ccc;
                border-radius: 5px;
                text-align: center;
                font-family: Arial, sans-serif;
            }
            .otp {
                font-size: 24px;
                font-weight: bold;
                color: #333;
            }
            .message {
                margin-top: 20px;
                font-size: 16px;
                color: #555;
            }
        </style>
    </head>
    <body>
        <div class="container">
            <h2>OTP Verification</h2>
            <p class="otp">${otp}</p>
            <p class="message">Please use the above OTP to verify your email address.</p>
        </div>
    </body>
    </html>
    `;  
}

export {generateOTP, getOtpHtml};