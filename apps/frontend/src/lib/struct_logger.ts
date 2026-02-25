/**
 * FORGE - Structured Logger Utility
 * Provides consistent logging format across environments.
 * Development: Colored, readable logs.
 * Production: JSON strings or silenced logs.
 */

type LogLevel = 'info' | 'warn' | 'error' | 'debug';

interface LogPayload {
    level: LogLevel;
    timestamp: string;
    message: string;
    data?: any;
}

class StructLogger {
    private formatLog(level: LogLevel, message: string, data?: any): LogPayload {
        return {
            level,
            timestamp: new Date().toISOString(),
            message,
            ...(data && { data })
        };
    }

    private print(level: LogLevel, message: string, data?: any) {
        const payload = this.formatLog(level, message, data);

        // In production, you might want to send this to a remote logging service
        // like Datadog, Sentry, or ELK, or simply output a JSON string.
        if (import.meta.env.PROD) {
            const jsonString = JSON.stringify(payload);
            switch (level) {
                case 'info':
                    console.info(jsonString);
                    break;
                case 'warn':
                    console.warn(jsonString);
                    break;
                case 'error':
                    console.error(jsonString);
                    break;
                case 'debug':
                    console.debug(jsonString);
                    break;
            }
            return;
        }

        // Development Environment Formatting
        const timeColor = 'color: gray';
        let levelColor = 'color: white';

        switch (level) {
            case 'info':
                levelColor = 'color: #3b82f6; font-weight: bold'; // Blue
                break;
            case 'warn':
                levelColor = 'color: #eab308; font-weight: bold'; // Yellow
                break;
            case 'error':
                levelColor = 'color: #ef4444; font-weight: bold'; // Red
                break;
            case 'debug':
                levelColor = 'color: #10b981; font-weight: bold'; // Green
                break;
        }

        const consoleArgs: any[] = [
            `%c[${payload.timestamp}]%c [${level.toUpperCase()}] %c${message}`,
            timeColor,
            levelColor,
            'color: inherit',
        ];

        if (data) {
            consoleArgs.push(data);
        }

        switch (level) {
            case 'info':
                console.info(...consoleArgs);
                break;
            case 'warn':
                console.warn(...consoleArgs);
                break;
            case 'error':
                console.error(...consoleArgs);
                break;
            case 'debug':
                console.debug(...consoleArgs);
                break;
        }
    }

    info(message: string, data?: any) {
        this.print('info', message, data);
    }

    warn(message: string, data?: any) {
        this.print('warn', message, data);
    }

    error(message: string, data?: any) {
        this.print('error', message, data);
    }

    debug(message: string, data?: any) {
        if (import.meta.env.DEV) {
            this.print('debug', message, data);
        }
    }
}

export const logger = new StructLogger();
