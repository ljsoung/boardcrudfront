import { Box, Container, Grid, Stack, Typography } from "@mui/material";
import { useParams } from "react-router-dom";
import TopComp from "./TopComp";

function createData(
  no: number,
  title: string,
  contents: string,
  author: string,
  createAt: Date,
) {
  return { no, title, author, createAt };
}

function Read() {
    const { id } = useParams();
    const post = createData(1, "제목이 짧음", "내용은 있음", "지성", new Date("2026-03-03"));

    if (!post) {
        return <div>id={id} (state 없음 → 서버에서 조회 필요)</div>;
    } 
    return (
        <>
            <Container>
                <Stack spacing={8}>
                    <TopComp />
                    <Box>
                        <Stack spacing={5}>
                            <Grid container spacing={2}>
                                <Grid size={8}>
                                    <Typography id="title" variant="h4"
                                    sx={{
                                        color: "#1a1616"
                                    }}>
                                    {post.title}
                                    </Typography>
                                </Grid>
                                <Grid size={2}>
                                    <Typography id="author" variant="subtitle1"
                                    sx={{
                                        color: "#1a1616",
                                        justifyContent: "right",
                                        }}>
                                    {post.author}
                                    </Typography> 
                                </Grid>
                                <Grid size={2}>
                                    <Typography id="createAt" variant="subtitle1"
                                    sx={{
                                        color: "#1a1616",
                                        justifyContent: "right",
                                        }}>
                                    {post.createAt.toLocaleDateString()}
                                    </Typography>
                                </Grid>
                            </Grid>
                        </Stack>
                    </Box>
                </Stack>
            </Container>
        </>
    )
}

export default Read;