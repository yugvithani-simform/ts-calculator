function showError(msg: string): never {
    throw new Error(msg);
}

export { showError };
