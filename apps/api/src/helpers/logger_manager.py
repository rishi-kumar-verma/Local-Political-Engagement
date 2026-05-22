import logging

logging.basicConfig(
    filename='../app.logs',
    filemode='a',             # 'a' for append (default), 'w' for overwrite
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)

logger = logging.getLogger(__name__)