const errorHandler = (err, req, res, next) => {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode);
  res.json({
    success: err.message,
    stack: process.env.NODE_ENV === "production" ? null : err.statck,
  });
};

export default errorHandler;
