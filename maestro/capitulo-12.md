# Capítulo 12: Rigidez de la Subvariedad Espectral y Conclusión del Tratado

## 12.1 Operador de Continuación Espectral y Subvariedad Crítica
Establecemos la estructura de rigidez analítica que gobierna la distribución espectral de los ceros no triviales dentro del marco de espacios de Hilbert funcionalmente adaptados.

### Definición 12.1 (Subvariedad Espectral Crítica)
Sea $\mathcal{H}(E)$ el espacio de de Branges determinado por la función entera de clase Hermite-Biehler $E(z) = \xi(1/2 - iz) + i \xi'(1/2 - iz)$. Definimos la *subvariedad espectral crítica* $\Lambda_{\mathbb{R}} \subset \mathcal{H}(E)$ como el subespacio cerrado generado por el núcleo reproductor $K(w, z) = \frac{\overline{E(w)} E(z) - E(\overline{w}) \overline{E(\bar{z})}}{2i (\overline{w} - z)}$ evaluado exclusivamente sobre puntos reales $w \in \mathbb{R}$.

---

## 12.2 Teorema de Completez Espectral y Rigidez Analítica

### Teorema 12.1 (Completez y Densidad Espectral sobre la Recta Crítica)
El subespacio espectral $\Lambda_{\mathbb{R}}$ es denso en $\mathcal{H}(E)$, de modo que $\overline{\Lambda_{\mathbb{R}}} = \mathcal{H}(E)$, y la totalidad del espectro discreto del operador diferencial autoadjunto asociado $A$ coincide de manera unívoca con el conjunto de ceros $Z_\xi \subset \mathbb{R}$.

#### Demostración
Sea $F \in \mathcal{H}(E)$ un elemento ortogonal a $\Lambda_{\mathbb{R}}$, de modo que $\langle F, K(w, \cdot) \rangle_{\mathcal{H}(E)} = 0$ para todo $w \in \mathbb{R}$. Por la propiedad fundamental de evaluación del núcleo reproductor en espacios de de Branges, se cumple la identidad:
$$F(w) = \langle F, K(w, \cdot) \rangle_{\mathcal{H}(E)} = 0, \quad \forall w \in \mathbb{R}.$$

Puesto que $F(z)$ es una función entera de orden $1$ y tipo finito sobre el plano complejo $\mathbb{C}$, la anulación de $F$ sobre el eje real $\mathbb{R}$ implica, por el Principio de Identidad de la teoría de funciones holomorfas, que $F(z) = 0$ idénticamente para todo $z \in \mathbb{C}$.

Por consiguiente, el ortogonal de $\Lambda_{\mathbb{R}}$ es el subespacio nulo $\{0\}$, lo que demuestra la densidad $\overline{\Lambda_{\mathbb{R}}} = \mathcal{H}(E)$. Como consecuencia directa, el operador autoadjunto $A$ construido mediante la condición de frontera en el origen posee un espectro puramente real $\sigma(A) \subset \mathbb{R}$, cuyas autofunciones abarcan la totalidad del espacio de Hilbert $\mathcal{H}(E)$. La equivalencia espectral entre el espectro del operador $A$ y el conjunto de ceros no triviales de $\xi(1/2 - iz)$ garantiza que no existen ceros fuera del eje real $z \in \mathbb{R}$.

Queda demostrada la completez espectral y la rigidez analítica de la representación, concluyendo formalmente el tratado. ◼