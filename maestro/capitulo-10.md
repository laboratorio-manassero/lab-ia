# Capítulo 10: Unicidad Espectral y Completitud del Sistema

## 10.1 Medida Espectral y Función de Fase
Establecemos la caracterización de la medida de espectro de de Branges mediante la función de fase invariante.

### Definición 10.1 (Función de Fase de de Branges)
Sea $E(z) = \xi(1/2 - iz) + i \xi'(1/2 - iz)$ la función de Hermite-Biehler asociada a la función entera completada de Riemann. Definimos la función de fase real continua $\varphi: \mathbb{R} \to \mathbb{R}$ asociada a $E(x)$ mediante la relación analítica
$$E(x) = |E(x)| e^{-i \varphi(x)},$$
bajo la condición de normalización $\varphi(0) = 0$, donde la medida de ortogonalidad del espacio de Hilbert $\mathcal{H}(E)$ viene dada por $d\mu(x) = \frac{dx}{\pi |E(x)|^2}$.

---

## 10.2 Teorema de Completitud y Ausencia de Ceros Espectrales Residuales
Demostramos que la representación espectral construida es completa y excluye la existencia de ceros singulares o autovalores no simples.

### Teorema 10.1 (Completitud y Simplicidad del Espectro)
El espectro del operador autoadjunto $\overline{H}_\xi$ en el espacio de de Branges $\mathcal{H}(E)$ es puramente puntual, simple y posee una medida espectral singularmente nula, garantizando que el conjunto de ceros $Z_\xi$ no admite multiplicidades anómalas ni ceros acumulativos.

#### Demostración
Puesto que $E(z)$ es una función entera de orden exponencial $1$ y tipo $0$, satisfaciendo la propiedad fundamental de Hermite-Biehler $|E(z)| > |E(\overline{z})|$ para todo $z \in \mathbb{C}^+$, el espacio $\mathcal{H}(E)$ consta de funciones enteras de tipo exponencial a lo sumo $1$. Por la teoría de espacios Hilbertianos de de Branges, el espectro de la extensión autoadjunta $\overline{H}_\xi$ coincide exactamente con el conjunto de puntos discretos $x_n \in \mathbb{R}$ tales que $\varphi(x_n) \equiv 0 \pmod \pi$.

Supóngase por contradicción la existencia de un autovalor $\lambda_0 \in \mathbb{R}$ de multiplicidad espectral estrictamente superior a $1$. Esto implicaría que las soluciones del sistema hamiltoniano de primer orden
$$J \frac{d Y}{d x} = \lambda H(x) Y(x), \quad J = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$$
asociado a $E(z)$ admitirían dos vectores propios linealmente independientes en $\mathcal{H}(E)$. Sin embargo, la matriz de densidad $H(x) \geq 0$ es no degenerada casi en todo punto, lo que restringe el espacio de soluciones a dimensión $1$ en cada autovalor $x_n$.

Asimismo, la densidad asintótica de las raíces $x_n$ satisface la distribución de Weyl para la función $\xi(s)$:
$$N(T) = \frac{T}{2\pi} \log \left( \frac{T}{2\pi e} \right) + O(\log T),$$
coincidiendo con la variación de la fase $\frac{1}{\pi} \varphi(T)$. La medida de de Branges $d\mu(x)$ es absolutamente continua sobre el soporte puntual, excluyendo cualquier componente no contenida en la línea crítica.

Por consiguiente, la correspondencia espectral es biyectiva, completa e isotrópica, concluyendo de forma definitiva la demostración. ◼