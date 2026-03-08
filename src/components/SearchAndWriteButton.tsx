import { Button, Grid, Stack, TextField } from "@mui/material";
import EditIcon from '@mui/icons-material/Edit';
import { useNavigate } from "react-router-dom";
import { useState } from "react";

function SearchAndWriteButton() {
    const navigate = useNavigate();
    const [keyword, setKeyword] = useState("");

    const handleSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") {
            navigate(`/?page=1&keyword=${encodeURIComponent(keyword)}`);
        }
    };

    return (
        <Grid container>
            <Grid size={12}>
                <Stack
                    direction="row"
                    spacing={1}
                    justifyContent="flex-end"
                >
                    <TextField
                        label="검색"
                        size="small"
                        value={keyword}
                        onChange={(e) => setKeyword(e.target.value)}
                        onKeyDown={handleSearch}
                        InputLabelProps={{
                            sx: {
                                fontFamily: "'Gamja Flower', sans-serif",
                                fontSize: 18
                            }
                        }}
                        sx={{
                            "& .MuiInputBase-input": {
                                fontFamily: "'Gamja Flower', sans-serif",
                                fontSize: 18
                            }
                        }}
                    />

                    <Button
                        variant="outlined"
                        startIcon={<EditIcon />}
                        sx={{
                            fontFamily: "'Gamja Flower', sans-serif",
                            fontSize: 18
                        }}
                        onClick={() => navigate("/write")}
                    >
                        글쓰기
                    </Button>
                </Stack>
            </Grid>
        </Grid>
    );
}

export default SearchAndWriteButton;