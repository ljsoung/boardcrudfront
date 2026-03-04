import { Box } from '@mui/material';
import Pagination from '@mui/material/Pagination';

function Paging(){
    return (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 2 }}>
            <Pagination count={10} variant="outlined"
            sx={{
                "& .MuiPaginationItem-root": {
                color: "#61f669",
                borderColor: "#2e7d32",
                },
                "& .Mui-selected": {
                backgroundColor: "#61f669",
                color: "black",
                borderColor: "#61f669",
                },
            }} />
        </Box>
        
    )
}

export default Paging;