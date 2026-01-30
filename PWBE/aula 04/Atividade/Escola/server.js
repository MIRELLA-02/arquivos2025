const express = require("express"); 
const cors = require ("cors");

const ProfessoresRoutes = require("./src/routes/professor.routes");
const DisciplinasRoutes = require("./src/routes/disciplina.routes");
const TurmasRoutes = require("./src/routes/turma.routes");
const PossuiRoutes = require("./src/routes/possui.routes");

const app = express();

app.use(express.json()); 
app.use(cors()); 


app.use(ProfessoresRoutes);
app.use(DisciplinasRoutes);
app.use(TurmasRoutes);
app.use(PossuiRoutes);

app.listen(3000, () => {
    console.log("Servidor online na porta 3000");
});