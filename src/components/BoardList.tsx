import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { Typography, Stack } from '@mui/material';
import { useNavigate, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { useQuery } from '@tanstack/react-query';
import Paging from './Paging';

interface Board {
    id: number;
    title: string;
    createdAt: string;
    author: {
        username: string;
    };
}

interface BoardPageResponse {
    content: Board[];
    totalPages: number;
    totalElements: number;
    size: number;
    number: number;
    first: boolean;
    last: boolean;
}

function BoardList() {
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();
    const keyword = searchParams.get("keyword") || "";

    const pageParam = Number(searchParams.get("page"));
    const page = !pageParam || pageParam < 1 ? 1 : pageParam;

    const fetchBoards = async (): Promise<BoardPageResponse> => {
        const response = await axios.get(
            `${import.meta.env.VITE_API_URL}/board/list`,
            {
                params: {
                    page: page - 1,
                    size: 10,
                    keyword: keyword
                }
            }
        );
        return response.data;
    };

    const { data, isLoading, isError, error } = useQuery({
        queryKey: ['boards', page, keyword],
        queryFn: fetchBoards
    });

    const handlePageChange = (value: number) => {
    setSearchParams({
        page: String(value),
        keyword: keyword
    });
};

    if (isLoading) {
        return <Typography>게시글을 불러오는 중...</Typography>;
    }

    if (isError) {
        console.error(error);
        return <Typography>게시글을 불러오지 못했습니다.</Typography>;
    }

    const rows = data?.content ?? [];
    const totalPages = data?.totalPages ?? 1;

    return (
        <Stack spacing={2}>
            <TableContainer component={Paper}>
                <Table sx={{ minWidth: 650 }} aria-label="simple table">
                    <TableHead>
                        <TableRow>
                            <TableCell>No.</TableCell>
                            <TableCell align="left">제목</TableCell>
                            <TableCell align="right">작성자</TableCell>
                            <TableCell align="right">작성일자</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {rows.map((row) => (
                            <TableRow
                                key={row.id}
                                sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                            >
                                <TableCell component="th" scope="row">
                                    {row.id}
                                </TableCell>

                                <TableCell align="left">
                                    <Typography
                                        sx={{
                                            cursor: "pointer",
                                            "&:hover": { textDecoration: "underline" }
                                        }}
                                        onClick={() => navigate(`/read/${row.id}`)}
                                    >
                                        {row.title}
                                    </Typography>
                                </TableCell>

                                <TableCell align="right">
                                    {row.author.username}
                                </TableCell>

                                <TableCell align="right">
                                    {new Date(row.createdAt).toLocaleDateString()}
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>

            <Paging
                page={page}
                totalPages={totalPages}
                onChange={handlePageChange}
            />
        </Stack>
    );
}

export default BoardList;