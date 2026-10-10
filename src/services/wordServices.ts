import type { 
    Category, 
    WordsHttpResponse, 
    WordRequest,
    UsersWordsHttpResponse,
    DeleteResponse,
    StatisticsResponse,
    TasksResponse,
    AnswersRequest,
    AnswersResponse,
    OwnWord
} from "../types/wordTypes";
import { api } from "./api";

export const getCategories = async (): Promise<Category[]> => {
    const response = await api.get<Category[]>(`/categories`);
    return response.data;
};

export const createWord = async (data: WordRequest): Promise<OwnWord> => {
    const response = await api.post<OwnWord>(`/create`, data);
    return response.data;
};

export const addNewWordById = async (id: string): Promise<OwnWord> => {
    const response = await api.post<OwnWord>(`/add/${id}`);
    return response.data;
};

export const editWord = async (
    id: string,
    data: WordRequest,
): Promise<OwnWord> => {
    const response = await api.patch<OwnWord>(`/edit/${id}`, data);
    return response.data;
};

export const getAllWords = async (
    keyword?: string,
    category?: Category | undefined,
    isIrregular?: boolean | undefined,
    page: number = 1,
    limit: number = 7,
): Promise<WordsHttpResponse> => {
    const parametrs = new URLSearchParams({
        ...(keyword !== '' ? {keyword: keyword} : {}),
        ...(category !== undefined ? {category: category} : {}),
        ...(isIrregular !== undefined ? {isIrregular: isIrregular.toString()} : {}),
        page: page.toString(),
        limit: limit.toString(),
    });

    const response = await api.get<WordsHttpResponse>(`/all?${parametrs}`);
    return response.data;
};

export const getUsersWords = async (
    keyword?: string,
    category?: Category | undefined,
    isIrregular?: boolean | undefined,
    page: number = 1,
    limit = 7,
): Promise <UsersWordsHttpResponse> => {
    const parametrs = new URLSearchParams({
        ...(keyword !== '' ? {keyword: keyword} : {}),
        ...(category !== undefined ? {category: category} : {}),
        ...(isIrregular !== undefined ? {isIrregular: isIrregular.toString()} : {}),
        page: page.toString(),
        limit: limit.toString(),
    });

    const response = await api.get<UsersWordsHttpResponse>(`/own?${parametrs}`);
    return response.data;
};

export const deleteUsersWord = async (id: string): Promise<DeleteResponse> => {
    const response = await api.delete<DeleteResponse>(`/delete/${id}`);
    return response.data;
};

export const getStatistics = async (): Promise<StatisticsResponse> => {
    const response = await api.get<StatisticsResponse>(`/statistics`);
    return response.data;
};

export const getTasks = async (): Promise<TasksResponse> => {
    const response = await api.get<TasksResponse>(`/tasks`);
    return response.data;
};

export const postAnswers = async (data: AnswersRequest): Promise<AnswersResponse> => {
    const response = await api.post<AnswersResponse>(`/answers`, data);
    return response.data;
};