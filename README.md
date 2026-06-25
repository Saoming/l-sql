# LSQL - Leveraging LLM for Enhanced SQL Query Generation

LSQL stands as a pioneering endeavor to meld the advanced capabilities of Large Language Models (LLMs) with the robust framework of SQL databases, including widely-used variants like SQLite3. This project explores the symbiosis between cutting-edge AI technology and traditional database management systems, aiming to revolutionize how we interact with databases.


## Overview

Structured Query Language (SQL) serves as the cornerstone for manipulating and retrieving information from relational databases. As the advent of Large Language Models reshapes our digital landscape, the concept of Retrieval Augmented Generation (RAG) has garnered significant attention, promising to enhance the way we engage with information systems. Amid this transformative era, there's a growing demand for interfaces that allow intuitive, natural language interactions with databases. LSQL emerges as a direct response to this demand, offering a streamlined, efficient solution for bridging the gap between natural language requests and SQL database operations.

### Addressing the Complexities of SQL Generation with Advanced Language Models

The advent of powerful natural language processing (NLP) techniques, particularly the development of large language models (LLMs), has opened intriguing pathways towards automating the generation of Structured Query Language (SQL) queries. This endeavor aims to translate human language inputs into precise SQL commands, streamlining data retrieval processes from databases. Throughout this journey, the research community has explored various strategies to harness the capabilities of LLMs for SQL generation, each with its unique set of challenges and insights:


#### Schema-Driven Approach

One of the most straightforward methodologies is the schema-driven approach. This technique involves teaching the language model about the specific structure or schema of the database tables in question. By instructing the model to understand the fundamental architecture of the data it will operate on, the theory is that it can more accurately and creatively construct the required SQL queries based on natural language prompts.


However, this method is not without its flaws. While conceptually simple, the approach often encounters practical difficulties. For instance, language models, despite being informed of the database schema, may occasionally produce queries with incorrect syntax or reference non-existent columns. These inaccuracies are particularly prevalent when the model deals with complex databases involving numerous tables and columns. The model's ability to retain and accurately apply detailed schema information diminishes as the complexity of the database increases, leading to a decline in the accuracy and reliability of the generated SQL queries.

Beyond refining the schema-driven approach, another promising strategy for improving the accuracy and consistency of SQL query generation with large language models involves incorporating examples directly within the model's prompts. This example-driven approach significantly enhances the model's ability to produce precise and relevant SQL queries, building upon the foundational knowledge of the database schema.


#### The Power of Examples in Prompt Engineering

Incorporating a few carefully selected examples into the prompt given to the language model serves as an effective way to guide the model's output towards the desired structure and syntax. This method capitalizes on the principle of "showing, not just telling" by providing the model with concrete instances of how natural language inputs correspond to SQL query outputs. Here's why this approach stands out:



1. **Improved Accuracy**: By seeing examples of correct SQL queries, the model has a clearer understanding of the goal, leading to a higher accuracy in the queries it generates. This is especially helpful in complex scenarios where simply understanding the schema might not be sufficient for accurate SQL generation.



2. **Greater Consistency**: Example-driven prompts help standardize the format and style of the generated SQL queries. This ensures a more consistent output, which is critical in professional and enterprise environments where uniformity and adherence to standards are important.



3. **Enhanced Adaptability**: When the model is exposed to examples across a variety of query types and complexities, it becomes better equipped to handle a wider range of prompt nuances. This adaptability is crucial for dealing with the dynamic and varied nature of real-world data retrieval needs.

#### Integrating Vector Stores and Embeddings for Contextual Relevance

An advanced strategy for further boosting the accuracy and effectiveness of the example-driven approach involves the use of vector stores and embeddings. This method enriches the selection process of examples by ensuring they are contextually relevant to the specific query at hand, rather than being randomly selected. Leveraging semantic search capabilities through vector embeddings, the system can dynamically identify and provide the Large Language Model (LLM) with examples most akin to the user's prompt, significantly enhancing the model's ability to generate accurate SQL queries.

##### Enhancing Contextual Relevance Through Semantic Search

Vector stores create a searchable space of embeddings, which are high-dimensional representations of data (in this case, examples of SQL queries and their natural language descriptions) that capture their underlying semantic meanings. When a new prompt is received, the model can perform a semantic search within this space to find closely related examples. This process involves:

1. **Converting the Prompt into an Embedding**: The user's natural language prompt is transformed into a vector embedding using the same model or technique that generated the embeddings in the vector store.

2. **Performing a Semantic Search**: This embedding is then used to query the vector store, identifying the nearest neighbor embeddings—that is, the examples most semantically related to the prompt.

3. **Retrieving Contextually Relevant Examples**: The examples corresponding to these nearest neighbor embeddings are then fed back into the model as part of the prompt, providing it with highly relevant context and guidance.

##### Advantages of Employing Vector Stores and Embeddings

1. **Increased Precision**: By ensuring that the examples are closely related to the user's prompt, the model can generate more precise SQL queries that are better aligned with the user's intent.
  
2. **Dynamic Learning**: This approach allows the model to dynamically adapt to the nature of the prompt, effectively learning from the most relevant examples each time it generates a query.

3. **Scalability and Efficiency**: Vector stores enable efficient retrieval of relevant examples from potentially vast datasets, ensuring that the model's performance scales well even as the number and variety of examples grow.

Incorporating vector stores and embeddings to provide the LLM with contextually relevant examples represents a cutting-edge enhancement to the example-driven approach for SQL query generation. This technique not only improves the accuracy of generated queries but also enriches the model's understanding and adaptability in dealing with diverse and complex queries. Through semantic search, the example selection process becomes a dynamic and an intelligent mechanism that significantly contributes to the overall effectiveness and sophistication of SQL generation techniques.

## References and Credits
The included example database is a list of the roughly 13,000 currently available cards within the YuGiOh Trading Card game. The data was provided by the [YGOProDeck API](https://ygoprodeck.com/api-guide/). This project manages to consistently query this data using natural language.

### Vanna.ai
[Vanna.ai](https://vanna.ai/) is a similar implementation written as a python based framework that supports various databases and vector stores, a lot of the above mentioned features are shared between vanna and this implementation with LSQL being a javascript / typescript implementation partially inspired by Vanna.

### ChromaDB
[ChromaDB](https://docs.trychroma.com/) is the main vector database of choice for many open-source projects such as this one. In this project it is being used in order to store the examples provided to the large language model in order to increase it's accuracy as well as enabling semantic search of stored embeddings to allow for contextual augmentation.
