import sys
import os
from pathlib import Path

# Get project paths
root_dir = Path(__file__).parent.parent
backend_dir = root_dir / "backend"

# Set PYTHONPATH to include backend directory
os.environ["PYTHONPATH"] = str(backend_dir)

# Add backend directory to sys.path
if str(backend_dir) not in sys.path:
    sys.path.insert(0, str(backend_dir))

# Set working directory to project root
os.chdir(str(root_dir))