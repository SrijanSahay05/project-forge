# Structured Logging System

## Overview
The project uses a unified structured logging system across all three main applications (API, Agents, and Frontend). This ensures consistent log formatting, making it easy to monitor, debug, and ingest logs into management platforms (like ELK, Datadog, or Sentry).

## 1. API (Django)
The API service uses `python-json-logger` to format Django's output as JSON.

### Configuration
- **Library**: `python-json-logger`
- **Settings**: Defined in `apps/api/config/settings/base.py`.
- **Formatter**: `JsonFormatter` including fields: `levelname`, `asctime`, `module`, `process`, `thread`, and `message`.

### Usage
Use the standard Python `logging` module. Django's existing loggers (like `django.request`) are automatically converted to JSON.

```python
import logging

logger = logging.getLogger(__name__)

def my_view(request):
    # Pass extra data as a dictionary for structured search
    logger.info("Processing request for item", extra={"item_id": 123})
    # ...
```

---

## 2. Agents (FastAPI)
The Agents service uses a dedicated utility to ensure its logs match the API's format.

### Configuration
- **Library**: `python-json-logger`
- **Utility**: `apps/agents/utils/struct_logger.py`
- **Initialization**: Initialized in `apps/agents/main.py` using `setup_logging()`.

### Usage
Use the standard Python `logging` module. The root logger is configured to output JSON to `stdout`.

```python
import logging

logger = logging.getLogger(__name__)

@app.get("/task")
async def run_task():
    logger.info("Agent task started", extra={"task": "data_sync"})
    # ...
```

---

## 3. Frontend (React/Vite)
The frontend uses a custom TypeScript logger to provide rich console output in development and structured JSON strings in production.

### Configuration
- **Utility**: `apps/frontend/src/lib/struct_logger.ts`
- **Import**: `import { logger } from "@/lib/struct_logger";`

### Behavior
- **Development**: Displays color-coded, labeled logs with timestamps. Easy for developers to read in the browser console.
- **Production**: Prints JSON strings. This follows standard ingestion patterns for browser-based logging services.

### Usage
Import the `logger` singleton from `@/lib/struct_logger`.

```typescript
import { logger } from '@/lib/struct_logger';

function MyComponent() {
  const handleAction = () => {
    logger.info('User clicked action button', { sessionId: 'abc-123' });
  };
  
  return (
    <button onClick={handleAction}>Click Me</button>
  );
}
```

### Log Levels
- `logger.info(message, data?)`
- `logger.warn(message, data?)`
- `logger.error(message, data?)`
- `logger.debug(message, data?)` (Debug logs are automatically silenced in production).

---

## Best Practices
1. **Use Levels Correctly**:
   - `INFO`: Normal operational events (e.g., service starts, user login).
   - `WARN`: Unexpected but non-critical events (e.g., retry attempt).
   - `ERROR`: Critical failures (e.g., database connection lost).
   - `DEBUG`: Verbose information for development.
2. **Contextual Data**: Pass additional info as a dictionary (`extra` in Python, second argument in TS) rather than string interpolation. This keeps the message static and searchable.
3. **Sensitive Information**: Never log PII (Personally Identifiable Information), secrets, or passwords.
