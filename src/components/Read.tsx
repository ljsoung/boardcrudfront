import {
  Box,
  Button,
  ButtonGroup,
  Container,
  Paper,
  Stack,
  TextField,
  Typography
} from "@mui/material";
import TopComp from "./TopComp";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

interface CommentItem {
  id: number;
  content: string;
  author: string;
  createdAt: string;
}

interface BoardDetail {
  id: number;
  title: string;
  content: string;
  createdAt: string;
  author: string;
  comments: CommentItem[];
}

function Read() {
  const { id } = useParams<{ id: string }>();
  const [comment, setComment] = useState("");
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const fetchBoardDetail = async (): Promise<BoardDetail> => {
    const response = await axios.get(
      `${import.meta.env.VITE_API_URL}/board/${id}`
    );
    return response.data;
  };

  const { data: board, isLoading, isError, error } = useQuery({
    queryKey: ["board", id],
    queryFn: fetchBoardDetail,
    enabled: !!id
  });

  const commentMutation = useMutation({
    mutationFn: async () => {
      return await axios.post(`${import.meta.env.VITE_API_URL}/comment/${id}`, {
        comment: comment
      });
    },
    onSuccess: () => {
      setComment("");
      queryClient.invalidateQueries({ queryKey: ["board", id] });
    },
    onError: (error) => {
      console.error("댓글 등록 실패:", error);
    }
  });

  const handleCommentSubmit = () => {
    if (!comment.trim()) {
      alert("댓글 내용을 입력해주세요.");
      return;
    }

    commentMutation.mutate();
  };

  const handleEditButtonClick = () => {
    {/* 추후 작성자만 수정 가능하도록 체크 */}
    navigate(`/edit/${id}`);
  }

  const handleDeleteButtonClick = async () => {
    if (window.confirm("정말로 이 게시글을 삭제하시겠습니까?")) {
      try {
        await axios.delete(`${import.meta.env.VITE_API_URL}/board/${id}`);
        alert("게시글이 삭제되었습니다.");
        navigate("/");
      } catch (error) {
        console.error("게시글 삭제 실패:", error);
        alert("작성자만 게시글을 삭제할 수 있습니다.");
      }
    }
  };

  if (isLoading) {
    return(<></>);
  }

  if (isError) {
    console.error(error);
    return(<></>);
  }

  if (!board) {
    return(<></>);
  }

  return (
    <Container>
      <Stack spacing={4}>
        <TopComp />

        <Paper elevation={3} sx={{ p: 4 }}>
          <Stack spacing={3}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                pb: 2
              }}
            >
              <Typography variant="h4" fontWeight="bold">
                {board.title}
              </Typography>
              <ButtonGroup variant="contained" aria-label="Basic button group" sx={{
                "& .MuiButtonGroup-grouped": {
                  borderColor: "white"
                }
              }}>
                <Button onClick={handleEditButtonClick} variant="contained" sx={{
                  color: "black",
                  fontFamily: "'Gamja Flower', sans-serif",
                  fontSize: 18,
                  backgroundColor: "#61f669",
                }}>
                  수정
                </Button>
                <Button onClick={handleDeleteButtonClick} variant="contained" sx={{
                  color: "black",
                  fontFamily: "'Gamja Flower', sans-serif",
                  fontSize: 18,
                  backgroundColor: "#61f669",
                }}>
                  삭제
                </Button>
              </ButtonGroup>
              
            </Box>

            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                borderBottom: "1px solid #ddd",
                pb: 2
              }}
            >
              <Typography>작성자: {board.author}</Typography>
              <Typography>
                작성일자: {new Date(board.createdAt).toLocaleDateString()}
              </Typography>
            </Box>

            <Box sx={{ minHeight: 150, pt: 2 }}>
              <Typography sx={{ whiteSpace: "pre-wrap" }}>
                {board.content}
              </Typography>
            </Box>
          </Stack>
        </Paper>

        <Paper elevation={2} sx={{ p: 3 }}>
          <Stack spacing={2}>

            <TextField
              fullWidth
              multiline
              minRows={3}
              placeholder="댓글을 입력하세요"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />

            <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
              <Button
                type="submit"
                variant="contained"
                sx={{
                color: "black",
                fontFamily: "'Gamja Flower', sans-serif",
                fontSize: 18,
                backgroundColor: "#61f669",
                }}
                onClick={handleCommentSubmit}
            >
                {commentMutation.isPending ? "등록 중..." : "댓글 등록"}
              </Button>
            </Box>
          </Stack>
        </Paper>

        <Paper elevation={2} sx={{ p: 3 }}>
          <Stack spacing={2}>
            <Typography variant="h6" fontWeight="bold">
              댓글 {board.comments.length}
            </Typography>

            {board.comments.length === 0 ? (
              <Typography>아직 댓글이 없습니다.</Typography>
            ) : (
              board.comments.map((item) => (
                <Box
                  key={item.id}
                  sx={{
                    borderBottom: "1px solid #ddd",
                    pb: 2,
                    mb: 2
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      mb: 1
                    }}
                  >
                    <Typography fontWeight="bold">{item.author}</Typography>
                    <Typography variant="body2">
                      {new Date(item.createdAt).toLocaleDateString()}
                    </Typography>
                  </Box>

                  <Typography sx={{ whiteSpace: "pre-wrap" }}>
                    {item.content}
                  </Typography>
                </Box>
              ))
            )}
          </Stack>
        </Paper>
      </Stack>
    </Container>
  );
}

export default Read;