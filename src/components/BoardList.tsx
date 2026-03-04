import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { Typography } from '@mui/material';

function createData(
  no: number,
  title: string,
  author: string,
  createAt: Date,
) {
  return { no, title, author, createAt };
}

const rows = [
  createData(1, "제목이 짧음", "지성", new Date("2026-03-03")),
  createData(2, "제목이 조금 짧음", "지성", new Date("2026-03-03")),
  createData(3, "제목이 이제 볼만하긴 함", "지성", new Date("2026-03-03")),
  createData(4, "제목이 꽤나 길어져서 마음에 들어짐", "지성", new Date("2026-03-03")),
  createData(5, "제목이 오지게 길어져서 하늘 높이 쳐다봐야 함", "지성", new Date("2026-03-03")),
  createData(6, "확인좀 해보겠습니다", "지성", new Date("2026-03-03")),
  createData(7, "제가 잘 못해여", "지성", new Date("2026-03-03")),
  createData(8, "근데 어쩌라고", "지성", new Date("2026-03-03")),
  createData(9, "뽀큐다 ㅇㅇ.", "지성", new Date("2026-03-03")),
  createData(10, "ㅋㅋ루삥뽕", "지성", new Date("2026-03-03")),
];

function BoardList() {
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
                                onClick={() => {
                                    {/* 제목 클릭 시 상세 내용으로 갈 수 있게 컴포넌트 제작 */}
                                }}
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