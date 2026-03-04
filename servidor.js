import express from "express"; // framework web  
import db from "./config/db.js";
// cria a aplicação express 
const app = express(); 

app.use(express.json()); 

const PORT = 3000;

//***************GET*****************/
app.get("/",(req, res)=>{
    res.json({
        mensagem: "Hello World"
    })
})

app.get("/alunos",async (req, res)=>{

    const [resultado] = await db.execute("SELECT * FROM alunos")
    res.json(resultado);
})

app.get("/alunos/:id", async (req, res)=>{
    const id = Number(req.params.id) 
    console.log(`Valor recebido ${id}`); 
    // const [aluno] =await db.execute(`SELECT * FROM tbaluno WHERE id = ${id} `)

    const [aluno] =await db.execute(`SELECT * FROM alunos WHERE id = ? `, [id])

    // const aluno = ALUNOS.filter( (aluno) => aluno.id === id )
    if(aluno.length >= 1){
        res.status(200).json(alunoS)
    }else{
        res.status(404).json({msg: "Aluno não encontrado"})
    }


})


//********************POST*************************/
app.post("/alunos",async (req, res) => {
  const { NOME } = req.body;

  const sql = "INSERT INTO alunos (NOME) VALUES (?)";

  const novoAluno = await db.query(sql, [NOME])
  


    res.json({mensagem: "Aluno cadastrado!"});
  });


//*************DELETE*******************/
app.delete("/alunos/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);

        const sql = "DELETE FROM alunos WHERE id = ?";

        const [resultado] = await db.query(sql, [id]);

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: "Aluno não encontrado"
            });
        }

        res.status(200).json({
            mensagem: "Aluno deletado com sucesso!"
        });

    } catch (err) {
        console.log(err);
        res.status(500).json(err);
    }
});

app.put("/alunos/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);
        const { nome } = req.body;

        const sql = "UPDATE alunos SET nome = ? WHERE id = ?";

        const [result] = await db.query(sql, [nome, id]);
        if (result.affectedRows === 0) {
            return res.status(404).json({
                mensagem: "Aluno não encontrado"
            });
        }

        res.status(200).json({
            mensagem: "Aluno atualizado com sucesso!"
        });

    } catch (err) {
        console.log(err);
        res.status(500).json(err);
    }
});

/******TURMAS**********/

app.put("/alunos/:id/turma", async (req, res) => {

    const id = Number(req.params.id);
    const { turma_id } = req.body;

    console.log("ID:", id);
    console.log("TURMA:", turma_id);

    const sql = "UPDATE alunos SET turma_id = ? WHERE id = ?";

    const [result] = await db.query(sql, [turma_id, id]);

    res.json(result);

});

/******Matriculas**********/

app.post("/matriculas", async (req, res) => {
  const { ALUNO_ID, CURSO_ID } = req.body;

  const sql = "INSERT INTO matriculas (ALUNO_ID, CURSO_ID) VALUES (?, ?)";

  await db.query(sql, [ALUNO_ID, CURSO_ID]);

  res.json({ mensagem: "Aluno matriculado!" });
});

app.get("/matriculas",async (req, res)=>{

    const [resultado] = await db.execute("SELECT * FROM matriculas")
    res.json(resultado);
})

app.get("/matriculas/:id", async (req, res)=>{
    const id = Number(req.params.id) 
    console.log(`Valor recebido ${id}`); 
    // const [aluno] =await db.execute(`SELECT * FROM tbaluno WHERE id = ${id} `)

    const [matriculas] =await db.execute(`SELECT * FROM matriculas WHERE id = ? `, [id])

    // const aluno = ALUNOS.filter( (aluno) => aluno.id === id )
    if(matriculas.length >= 1){
        res.status(200).json(matriculas)
    }else{
        res.status(404).json({msg: "Matrícula não encontrado"})
    }


})

app.delete("/matriculas/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);

        const sql = "DELETE FROM matriculas WHERE id = ?";

        const [resultado] = await db.query(sql, [id]);

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensagem: "Matrícula não encontrada"
            });
        }

        res.status(200).json({
            mensagem: "Matrícula deletado com sucesso!"
        });

    } catch (err) {
        console.log(err);
        res.status(500).json(err);
    }
});

app.put("/matriculas/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { CURSO_ID } = req.body;

    const sql = "UPDATE matriculas SET CURSO_ID = ? WHERE id = ?";

    const [result] = await db.query(sql, [CURSO_ID, id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({
        mensagem: "Matrícula não encontrada"
      });
    }

    res.status(200).json({
      mensagem: "Curso atualizado com sucesso!"
    });

  } catch (err) {
    console.log(err);
    res.status(500).json(err);
  }
});

app.listen(PORT, ()=>{
console.log(`Servidor rodando em http://localhost:${PORT}`);
})
    