import { Box, Button, Container, Stack, TextField} from "@mui/material";
import TopComp from "./TopComp";
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Write() {

    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async(e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!title.trim() || !content.trim()) {
        alert("제목과 내용을 입력해주세요!");
        return;
        }

        try{
            const response = await axios.post(`${import.meta.env.VITE_API_URL}/board/create`,
                {
                    title,
                    content
                },
                {
                    headers: {
                        'Content-Type': 'application/json'
                    },
                },
            );

            const boardId = response.data;

            alert("등록 완료!");
            setTitle('');
            setContent('');

            navigate(`/read/${boardId}`)
        } catch(err){
            console.error(err);
              alert("등록 실패! 콘솔 확인");
        }
    }

    return(<>
        <Container>
            <Stack spacing={10}>
                <TopComp />
                <Box 
                component="form"
                onSubmit={handleSubmit}
                sx={{
                    border: "1px solid #ccc",
                    borderRadius: 2,
                    padding: 3
                }}>
                    <Stack spacing={5}>
                        <TextField id="title" variant="standard" fullWidth 
                        sx={{
                        "& .MuiInputBase-input": {
                            fontSize: 28
                        },
                        "& .MuiInputLabel-root": {
                            fontSize: 20
                        }
                        }}
                        placeholder="제목" onChange={(e) => {
                            setTitle(e.target.value);
                        }} value={title}/>  
                        <TextField multiline rows={14} fullWidth placeholder="내용" value={content} onChange={(e) => {
                            setContent(e.target.value);
                        }}/>
                        <Box
                        sx={{
                            display: "flex",
                            justifyContent: "flex-end"
                        }}
                        >
                        <Button
                            type="submit"
                            variant="contained"
                            sx={{
                            color: "black",
                            fontFamily: "'Gamja Flower', sans-serif",
                            fontSize: 18,
                            backgroundColor: "#61f669",
                            }}
                        >
                            등록
                        </Button>
                        </Box>
                    </Stack>
            </Box>
            </Stack>
        </Container>
    </>)
}

export default Write;