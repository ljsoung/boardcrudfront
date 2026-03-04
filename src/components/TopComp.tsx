import { AppBar, Box, Button, IconButton, Toolbar, Typography } from "@mui/material";

function TopComp (){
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
            color: 'black' }}>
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