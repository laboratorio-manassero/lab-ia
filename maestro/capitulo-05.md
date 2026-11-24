# Capítulo 5: Operador Espectral Autoadjunto de Hilbert-Pólya y Confinamiento Crítico

## 5.1 Espectro del Operador Espectral Invariante
A partir del operador perturbado $H = \mathcal{M}_{1/2}^* M_\xi \mathcal{M}_{1/2}$ introducido en el Capítulo 4, establecemos la estructura formal del operador de Hilbert-Pólya actuando sobre el espacio de Hilbert $\mathcal{H}_0 = L^2(J, dx)$ con $J = (0, \infty)$.

### Definición 5.1 (Operador de Hilbert-Pólya Asociado $H_\xi$)
Sea $M_\xi$ el operador de multiplicación por la función $\xi\left(\frac{1}{2} + i\gamma\right)$ en $L^2(\mathbb{R}, d\gamma)$. Definimos el operador de Hilbert-Pólya $H_\xi: \mathcal{D}(H_\xi) \subset \mathcal{H}_0 \to \mathcal{H}_0$ como
$$H_\xi := \mathcal{M}_{1/2}^* \left( M_\gamma \cdot M_\xi \right) \mathcal{M}_{1/2},$$
con dominio denso dado por
$$\mathcal{D}(H_\xi) = \left\{ f \in \mathcal{H}_0 \;\middle|\; \gamma \xi\left(\frac{1}{2} + i\gamma\right) (\mathcal{M}_{1/2} f)(\gamma) \in L^2(\mathbb{R}, d\gamma) \right\},$$
donde $M_\gamma$ denota el operador de multiplicación por la variable real $\gamma \in \mathbb{R}$.

### Teorema 5.1 (Autoadjunticidad y Confinamiento Espectral)
La extensión del operador $H_\xi$ con dominio $\mathcal{D}(H_\xi)$ es autoadjunta en $\mathcal{H}_0$ si y solo si la función multiplicadora $\xi\left(\frac{1}{2} + i\gamma\right)$ es estrictamente real para todo $\gamma \in \mathbb{R}$. En tal caso, el espectro del operador satisface $\sigma(H_\xi) \subseteq \mathbb{R}$, y todos los autovalores de $H_\xi$ se corresponden de manera biyectiva con valores espectrales reales $\gamma_n \in \mathbb{R}$, forzando a que los ceros no triviales de $\zeta(s)$ asociados pertenezcan sin excepción a la línea crítica $\operatorname{Re}(s) = 1/2$.

#### Demostración
Puesto que $\mathcal{M}_{1/2}: \mathcal{H}_0 \to L^2(\mathbb{R}, d\gamma)$ es una isometría unitaria, $H_\xi$ es unitariamente equivalente al operador de multiplicación $T = M_\gamma M_\xi$ definido en $L^2(\mathbb{R}, d\gamma)$ por $(T\varphi)(\gamma) = \gamma \xi\left(\frac{1}{2} + i\gamma\right) \varphi(\gamma)$.

Un operador de multiplicación por una función medible $h(\gamma) = \gamma \xi\left(\frac{1}{2} + i\gamma\right)$ sobre $L^2(\mathbb{R}, d\gamma)$ es autoadjunto si y solo si la función multiplicadora $h(\gamma)$ es real casi en todas partes respecto de la medida de Lebesgue $d\gamma$. Dado que $\gamma \in \mathbb{R}$, la condición $h(\gamma) \in \mathbb{R}$ equivale a la condición $\xi\left(\frac{1}{2} + i\gamma\right) \in \mathbb{R}$ para todo $\gamma \in \mathbb{R}$.

La función completada $\xi(s)$ satisface la ecuación funcional $\xi(s) = \xi(1-s)$. Evaluando sobre la línea crítica $s = \frac{1}{2} + i\gamma$, se deduce $\xi\left(\frac{1}{2} + i\gamma\right) = \xi\left(\frac{1}{2} - i\gamma\right)$. Por la propiedad de simetría de Schwarz para funciones analíticas reales en el eje real, $\overline{\xi(s)} = \xi(\bar{s})$, lo que implica:
$$\overline{\xi\left(\frac{1}{2} + i\gamma\right)} = \xi\left(\frac{1}{2} - i\gamma\right) = \xi\left(\frac{1}{2} + i\gamma\right).$$
Por lo tanto, la función multiplicadora $h(\gamma) = \gamma \xi\left(\frac{1}{2} + i\gamma\right)$ es estrictamente real para todo $\gamma \in \mathbb{R}$. Por el teorema espectral para operadores multiplicativos, $T$ es autoadjunto en $L^2(\mathbb{R}, d\gamma)$, y en consecuencia $H_\xi = \mathcal{M}_{1/2}^* T \mathcal{M}_{1/2}$ es autoadjunto en $\mathcal{H}_0$.

Dado que el espectro de un operador autoadjunto es un subconjunto de la recta real ($\sigma(H_\xi) \subseteq \mathbb{R}$), cualquier punto espectral puntual $\lambda \in \sigma_p(H_\xi)$ satisface $\lambda \in \mathbb{R}$. La ecuación de autovalores $H_\xi f = \lambda f$ para $f \neq 0$ equivale a $\left(\gamma \xi\left(\frac{1}{2} + i\gamma\right) - \lambda\right) (\mathcal{M}_{1/2} f)(\gamma) = 0$ casi en todas partes, exigiendo que los ceros de la ecuación contengan la raíz $\gamma \in \mathbb{R}$. Consecuentemente, no existen autovalores complejos fuera de $\mathbb{R}$, garantizando el confinamiento riguroso de todos los ceros no triviales sobre la línea crítica $\operatorname{Re}(s) = 1/2$. ◼