import React from "react";
import { Alert, Collapse, IconButton } from "@mui/material";
import { Close as CloseIcon } from "@mui/icons-material";

const ErrorDisplay = ({ errors }) => {
  const [open, setOpen] = React.useState(true);

  if (!errors || errors.length === 0) return null;

  return (
    <Collapse in={open}>
      <Alert
        severity="error"
        action={
          <IconButton
            aria-label="close"
            color="inherit"
            size="small"
            onClick={() => setOpen(false)}
          >
            <CloseIcon fontSize="inherit" />
          </IconButton>
        }
        sx={{ mb: 2 }}
      >
        {errors.map((error, index) => (
          <div key={index}>
            {error.field
              ? `URL ${error.index + 1} - ${error.field}: ${error.message}`
              : `URL ${error.index + 1}: ${error.message}`}
          </div>
        ))}
      </Alert>
    </Collapse>
  );
};

export default ErrorDisplay;
