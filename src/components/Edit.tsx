import { Box, Button, Container, Stack, TextField } from "@mui/material";
import TopComp from "./TopComp";
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

interface BoardDetail {
  id: number;
  title: string;
  content: string;
  createdAt: string;
  author: string;
}

function Edit() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBoard = async () => {
      try {
        const response = await axios.get<BoardDetail>(
          `${import.meta.env.VITE_API_URL}/board/${id}`
        );

        setTitle(response.data.title);
        setContent(response.data.content);
      } catch (err) {
        console.error(err);
        alert("게시글 정보를 불러오지 못했습니다.");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchBoard();
    }
  }, [id]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      alert("제목과 내용을 입력해주세요!");
      return;
    }

    try {
      await axios.put(
        `${import.meta.env.VITE_API_URL}/board/${id}`,
        {
          title,
          content,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      alert("수정 완료!");
      navigate(`/read/${id}`);
    } catch (err) {
      console.error(err);
      alert("수정 실패! 콘솔 확인");
    }
  };

  if (loading) {
    return <div>로딩 중...</div>;
  }

  return (
    <Container>
      <Stack spacing={10}>
        <TopComp />

        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{
            border: "1px solid #ccc",
            borderRadius: 2,
            padding: 3,
          }}
        >
          <Stack spacing={5}>
            <TextField
              id="title"
              variant="standard"
              fullWidth
              sx={{
                "& .MuiInputBase-input": {
                  fontSize: 28,
                },
                "& .MuiInputLabel-root": {
                  fontSize: 20,
                },
              }}
              placeholder="제목"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <TextField
              multiline
              rows={14}
              fullWidth
              placeholder="내용"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />

            <Box
              sx={{
                display: "flex",
                justifyContent: "flex-end",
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
                수정 완료
              </Button>
            </Box>
          </Stack>
        </Box>
      </Stack>
    </Container>
  );
}

export default Edit;