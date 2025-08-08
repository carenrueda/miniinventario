export const successResponse = (res, data, status = 200) => {
    res.status(status).json({
        success: true,
        ...data
    });
};

export const errorResponse = (res, message, status = 500, error = null) => {
    res.status(status).json({
        success: false,
        message,
        error: process.env.NODE_ENV === 'development' ? error : undefined
    });
};

export const notFoundResponse = (res, entity) => {
    res.status(404).json({
        success: false,
        message: `${entity} no encontrado`
    });
};