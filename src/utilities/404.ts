function notFoundHandler(req, res) {
  res.status(404).json({
    status: "fail",
    message: `Cannot find ${req.originalUrl} on this server.`,
  });
}

export default notFoundHandler;
