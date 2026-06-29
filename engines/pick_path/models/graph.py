import networkx as nx

class WarehouseGraph:
    """Graph representation of the warehouse floor plan."""
    def __init__(self, aisles: int = 10, racks_per_aisle: int = 20):
        self.graph = nx.grid_2d_graph(aisles, racks_per_aisle)
        # Add weights based on real-time congestion
        for (u, v) in self.graph.edges():
            self.graph.edges[u, v]['weight'] = 1.0

    def add_obstacle(self, pos: tuple):
        if pos in self.graph:
            self.graph.remove_node(pos)

    def update_congestion(self, edge: tuple, weight: float):
        if edge in self.graph.edges:
            self.graph.edges[edge]['weight'] = weight

    def get_path(self, start: tuple, end: tuple):
        return nx.astar_path(self.graph, start, end, weight='weight')
