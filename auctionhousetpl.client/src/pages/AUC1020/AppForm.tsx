import { Alert, Button, Container, Select } from "@mui/material";
import Swal from "sweetalert2";

/**
 * 競標人註冊
 */
export default function AUC1020_AppForm() {

  return (
    <Container component="main" maxWidth='xs' sx={{ outline: 'dashed 1px red' }}>
      <h1>AUC1020 競標人註冊</h1>
      <Alert severity="error">
        先簡單假作註冊以可以測試競價。
      </Alert>

      <Select></Select>

      <Button>註冊競標人</Button>

    </Container>
  )
}
