import { Box } from '@mui/material';
import Pagination from '@mui/material/Pagination';

interface PagingProps {
    page: number;
    totalPages: number;
    onChange: (value: number) => void;
}

function Paging({ page, totalPages, onChange }: PagingProps) {
    return (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 2 }}>
            <Pagination
                page={page}
                count={totalPages}
                onChange={(_, value) => onChange(value)}
                variant="outlined"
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
                }}
            />
        </Box>
    );
}

export default Paging;