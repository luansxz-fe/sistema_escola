import { jest } from "@jest/globals";

const mockModel = {
  listarAlunosModel: jest.fn(),
  buscarAlunoPorIdModel: jest.fn(),
  criarAlunoModel: jest.fn(),
  atualizarAlunoModel: jest.fn(),
  removerAlunoModel: jest.fn(),
};

jest.unstable_mockModule("../models/alunosModel.js", () => mockModel);

const {
  listarAlunos,
  buscarAlunoPorId,
  criarAluno,
  atualizarAluno,
  removerAluno,
} = await import("../controllers/alunosController.js");

const mockResponse = () => {
  const res = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  return res;
};

describe("Alunos Controller", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("Deve listar alunos", async () => {
    const req = {};
    const res = mockResponse();

    const alunos = [{ id: 1, nome: "João" }];

    mockModel.listarAlunosModel.mockResolvedValue(alunos);

    await listarAlunos(req, res);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(alunos);
  });

  test("Deve retornar erro ao listar alunos", async () => {
    const req = {};
    const res = mockResponse();

    mockModel.listarAlunosModel.mockRejectedValue(new Error("Erro"));

    await listarAlunos(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
  });

  test("Deve buscar aluno por ID", async () => {
    const req = { params: { id: 1 } };
    const res = mockResponse();

    const aluno = { id: 1, nome: "Maria" };

    mockModel.buscarAlunoPorIdModel.mockResolvedValue(aluno);

    await buscarAlunoPorId(req, res);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(aluno);
  });

  test("Deve retornar 404 se aluno não existir", async () => {
    const req = { params: { id: 1 } };
    const res = mockResponse();

    mockModel.buscarAlunoPorIdModel.mockResolvedValue(undefined);

    await buscarAlunoPorId(req, res);

    expect(res.status).toHaveBeenCalledWith(404);
  });

  test("Deve criar aluno com sucesso", async () => {
    const req = {
      body: {
        nome: "João",
        cpf: "12345678900",
        email: "joao@email.com",
        telefone: "9999",
        data_nascimento: "2000-01-01",
        turma_id: 1,
        status: "ativo",
      },
    };
    const res = mockResponse();

    mockModel.criarAlunoModel.mockResolvedValue(10);

    await criarAluno(req, res);

    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith({
      mensagem: "Aluno cadastrado com sucesso",
      id: 10,
    });
  });

  test("Deve retornar 400 se faltar campos obrigatórios", async () => {
    const req = {
      body: {
        nome: "João",
      },
    };
    const res = mockResponse();

    await criarAluno(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
  });

  test("Deve retornar erro ao criar aluno", async () => {
    const req = {
      body: {
        nome: "João",
        cpf: "12345678900",
        email: "joao@email.com",
        telefone: "9999",
        data_nascimento: "2000-01-01",
        turma_id: 1,
      },
    };
    const res = mockResponse();

    mockModel.criarAlunoModel.mockRejectedValue(new Error("Erro"));

    await criarAluno(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
  });

  test("Deve atualizar aluno com sucesso", async () => {
    const req = {
      params: { id: 1 },
      body: {
        nome: "Atualizado",
        cpf: "123",
        email: "email@email.com",
        telefone: "999",
        data_nascimento: "2000-01-01",
        turma_id: 1,
        status: "ativo",
      },
    };
    const res = mockResponse();

    mockModel.buscarAlunoPorIdModel.mockResolvedValue({ id: 1 });

    await atualizarAluno(req, res);

    expect(mockModel.atualizarAlunoModel).toHaveBeenCalled();
    expect(res.status).toHaveBeenCalledWith(200);
  });

  test("Deve retornar 404 ao atualizar aluno inexistente", async () => {
    const req = {
      params: { id: 1 },
      body: {},
    };
    const res = mockResponse();

    mockModel.buscarAlunoPorIdModel.mockResolvedValue(undefined);

    await atualizarAluno(req, res);

    expect(res.status).toHaveBeenCalledWith(404);
  });

  test("Deve remover aluno com sucesso", async () => {
    const req = { params: { id: 1 } };
    const res = mockResponse();

    mockModel.buscarAlunoPorIdModel.mockResolvedValue({ id: 1 });

    await removerAluno(req, res);

    expect(mockModel.removerAlunoModel).toHaveBeenCalledWith(1);
    expect(res.status).toHaveBeenCalledWith(200);
  });

  test("Deve retornar 404 ao remover aluno inexistente", async () => {
    const req = { params: { id: 1 } };
    const res = mockResponse();

    mockModel.buscarAlunoPorIdModel.mockResolvedValue(undefined);

    await removerAluno(req, res);

    expect(res.status).toHaveBeenCalledWith(404);
  });
});