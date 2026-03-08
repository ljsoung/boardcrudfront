import { AppBar, Box, Button, IconButton, Toolbar, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

function TopComp (){
  
  const navigate = useNavigate();

    return(
      <Box>
        <AppBar position="static" sx={{ backgroundColor: "#61f669" }}>
          <Toolbar>
            <IconButton
              size="large"
              edge="start"
              color="inherit"
              aria-label="menu"
              sx={{ mr: 2 }}
            >
            </IconButton>
            <Typography variant="h6" 
            component="div" 
            sx={{ flexGrow: 1, 
            justifyContent: 'center', 
            display: 'flex',
            fontFamily: "'Gamja Flower', sans-serif",
            fontSize: 30,
            color: 'black',
            cursor: "pointer", }}
            onClick={() => navigate('/')}>
              대나무 숲
            </Typography>
                <Button 
                sx={{
                  color: "black",
                  fontFamily: "'Gamja Flower', sans-serif",
                  fontSize: 18
                }}
                >Login</Button>
          </Toolbar>
        </AppBar>
      </Box>
    )
} 

export default TopComp;