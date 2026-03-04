import { Container, Stack } from "@mui/material";
import TopComp from "./TopComp";
import SearchAndWriteButton from "./SearchAndWriteButton";
import BoardList from "./BoardList";
import Paging from "./Paging";

function HomePage() {
    return(
        <Container>
            <Stack
             spacing={2}>
                <TopComp />
                <SearchAndWriteButton />
                <BoardList />
                <Paging />
            </Stack>
        </Container>
    )
}

export default HomePage;