import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';

function createData(
  no: number,
  title: string,
  contents: string,
  author: string,
  createAt: Date,
) {
  return { no, title, author, createAt };
}

const rows = [
  createData(1, "제목이 짧음", "내용은 있음", "지성", new Date("2026-03-03")),
  createData(2, "제목이 조금 짧음", "내용은 있음", "지성", new Date("2026-03-03")),
  createData(3, "제목이 이제 볼만하긴 함", "내용은 있음", "지성", new Date("2026-03-03")),
  createData(4, "제목이 꽤나 길어져서 마음에 들어짐", "내용은 있음", "지성", new Date("2026-03-03")),
  createData(5, "제목이 오지게 길어져서 하늘 높이 쳐다봐야 함", "내용은 있음", "지성", new Date("2026-03-03")),
  createData(6, "확인좀 해보겠습니다", "내용은 있음", "지성", new Date("2026-03-03")),
  createData(7, "제가 잘 못해여", "내용은 있음", "지성",  new Date("2026-03-03")),
  createData(8, "근데 어쩌라고", "내용은 있음", "지성", new Date("2026-03-03")),
  createData(9, "뽀큐다 ㅇㅇ.", "내용은 있음", "지성", new Date("2026-03-03")),
  createData(10, "ㅋㅋ루삥뽕", "내용은 있음", "지성", new Date("2026-03-03")),
];

function BoardList() {

    const navigate = useNavigate();

    return(
        <>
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
                        key={row.no}
                        sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                        >
                        <TableCell component="th" scope="row">
                            {row.no}
                        </TableCell>
                        <TableCell align="left">
                            <Typography
                            sx={{
                                cursor: "pointer",
                                "&:hover": { textDecoration: "underline" }
                            }}
                            onClick={() => navigate(`/read/${row.no}`)}
                            >
                            {row.title}
                            </Typography>
                        </TableCell>
                        <TableCell align="right">{row.author}</TableCell>
                        <TableCell align="right">{row.createAt.toLocaleDateString()}</TableCell>
                        </TableRow>
                    ))}
                    </TableBody>
                </Table>
                </TableContainer>
        </>
    );
}

export default BoardList;