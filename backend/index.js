app.post("/login", (req, res) => {
  const { username, password } = req.body;

  // Accept ANY username & password
  if (username && password) {
    res.json({
      success: true,
      message: "Login successful"
    });
  } else {
    res.json({
      success: false,
      message: "Username or password missing"
    });
  }
});
