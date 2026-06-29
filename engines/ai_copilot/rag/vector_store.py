import faiss
import numpy as np
from sentence_transformers import SentenceTransformer

class WarehouseKnowledgeStore:
    """FAISS-based vector store for RAG across operational logs and docs."""
    def __init__(self, dimension: int = 384):
        self.index = faiss.IndexFlatL2(dimension)
        self.model = SentenceTransformer('all-MiniLM-L6-v2')
        self.metadata = []

    def add_documents(self, docs: list):
        embeddings = self.model.encode(docs)
        self.index.add(np.array(embeddings).astype('float32'))
        self.metadata.extend(docs)

    def search(self, query: str, k: int = 3):
        query_vec = self.model.encode([query])
        distances, indices = self.index.search(np.array(query_vec).astype('float32'), k)
        
        results = []
        for idx in indices[0]:
            if idx < len(self.metadata):
                results.append(self.metadata[idx])
        return results
